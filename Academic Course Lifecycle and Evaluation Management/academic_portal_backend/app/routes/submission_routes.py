from flask import Blueprint, request, jsonify, current_app, send_from_directory
from app.database import db
from app.models.submission import Submission
from app.models.assignment import Assignment
from app.utils.decorators import login_required, roles_required
from app.utils.response_formatter import success, error
import os
from werkzeug.utils import secure_filename

ALLOWED_EXTENSIONS = set(['pdf','doc','docx','txt','zip','py','java','png','jpg','jpeg'])

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

submission_bp = Blueprint('submission_bp', __name__)

@submission_bp.route('/<int:assignment_id>', methods=['POST'])
@roles_required('student')
def submit_assignment(assignment_id):
    a = Assignment.query.get_or_404(assignment_id)

    # if file included
    file = request.files.get('file')
    content = request.form.get('content') or request.json and request.json.get('content')

    file_path = None
    if file:
        if file.filename == '':
            return error("No file selected", 400)
        if not allowed_file(file.filename):
            return error("File type not allowed", 400)
        filename = secure_filename(file.filename)
        save_path = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
        # Ensure unique
        base, ext = os.path.splitext(filename)
        counter = 1
        while os.path.exists(save_path):
            filename = f"{base}_{counter}{ext}"
            save_path = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
            counter += 1
        file.save(save_path)
        file_path = save_path

    submission = Submission(assignment_id=assignment_id, student_id=request.user.id, file_path=file_path, content=content)
    db.session.add(submission)
    db.session.commit()

    return jsonify(success(submission.to_dict(), "Submitted")), 201

@submission_bp.route('/student/<int:student_id>', methods=['GET'])
@login_required
def submissions_by_student(student_id):
    # students can see only their own, instructors/admins can see others
    if request.user.role == 'student' and request.user.id != student_id:
        return error("Permission denied", 403)
    subs = Submission.query.filter_by(student_id=student_id).all()
    return jsonify(success([s.to_dict() for s in subs])), 200

@submission_bp.route('/assignment/<int:assignment_id>', methods=['GET'])
@login_required
def submissions_for_assignment(assignment_id):
    # instructors/admins see all submissions; students see their own
    if request.user.role == 'student':
        subs = Submission.query.filter_by(assignment_id=assignment_id, student_id=request.user.id).all()
    else:
        subs = Submission.query.filter_by(assignment_id=assignment_id).all()
    return jsonify(success([s.to_dict() for s in subs])), 200

@submission_bp.route('/file/<path:filename>', methods=['GET'])
@login_required
def download_file(filename):
    # Serve files from UPLOAD_FOLDER
    uploads = current_app.config['UPLOAD_FOLDER']
    return send_from_directory(uploads, filename, as_attachment=True)
