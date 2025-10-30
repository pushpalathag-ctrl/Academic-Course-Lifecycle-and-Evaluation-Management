from flask import Blueprint, request, jsonify
from app.database import db
from app.models.submission import Submission
from app.models.grade import Grade
from app.utils.decorators import roles_required, login_required
from app.utils.response_formatter import success, error

grade_bp = Blueprint('grade_bp', __name__)

# ----------------------------------------
# Create or update a grade for a submission
# ----------------------------------------
@grade_bp.route('/<int:submission_id>', methods=['POST'])
@roles_required('instructor', 'admin')
def grade_submission(submission_id):
    sub = Submission.query.get_or_404(submission_id)
    data = request.get_json() or {}

    score = data.get('score')
    feedback = data.get('feedback')

    if score is None:
        return error("Score is required", 400)

    # Check if grade already exists
    existing_grade = Grade.query.filter_by(submission_id=sub.id).first()

    if existing_grade:
        existing_grade.score = float(score)
        existing_grade.feedback = feedback
        existing_grade.grader_id = request.user.id
        sub.graded = True
        db.session.commit()
        return jsonify(success(existing_grade.to_dict(), "Grade updated successfully")), 200
    else:
        new_grade = Grade(
            submission_id=sub.id,
            grader_id=request.user.id,
            score=float(score),
            feedback=feedback
        )
        sub.graded = True
        db.session.add(new_grade)
        db.session.commit()
        return jsonify(success(new_grade.to_dict(), "Grade recorded successfully")), 201


# ----------------------------------------
# Get all grades for a student
# ----------------------------------------
@grade_bp.route('/student/<int:student_id>', methods=['GET'])
@roles_required('student', 'instructor', 'admin')
def grades_for_student(student_id):
    # Students can only see their own grades unless instructor/admin
    if request.user.role == 'student' and request.user.id != student_id:
        return error("Permission denied", 403)

    grades = (
        Grade.query
        .join(Submission)
        .filter(Submission.student_id == student_id)
        .all()
    )

    if not grades:
        return jsonify(success([], "No grades found for this student")), 200

    return jsonify(success([g.to_dict() for g in grades], "Grades fetched successfully")), 200


# ----------------------------------------
# Get a specific submission's grade
# ----------------------------------------
@grade_bp.route('/submission/<int:submission_id>', methods=['GET'])
@login_required
def grade_for_submission(submission_id):
    sub = Submission.query.get_or_404(submission_id)
    grade = Grade.query.filter_by(submission_id=submission_id).first()

    if not grade:
        return error("This submission has not been graded yet", 404)

    # Permission check — only student who owns it or instructor/admin
    if request.user.role == 'student' and sub.student_id != request.user.id:
        return error("Permission denied", 403)

    return jsonify(success(grade.to_dict(), "Grade fetched successfully")), 200
