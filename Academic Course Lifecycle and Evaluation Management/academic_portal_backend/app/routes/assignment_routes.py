from flask import Blueprint, request, jsonify
from app.database import db
from app.models.assignment import Assignment
from app.models.course import Course
from app.utils.decorators import login_required, roles_required
from app.utils.response_formatter import success, error

assignment_bp = Blueprint('assignment_bp', __name__)

@assignment_bp.route('/', methods=['POST'])
@roles_required('instructor', 'admin')
def create_assignment():
    data = request.get_json() or {}
    title = data.get('title')
    description = data.get('description')
    course_id = data.get('course_id')
    due_date = data.get('due_date')  # ISO string expected or None

    if not (title and course_id):
        return error("title and course_id required", 400)

    course = Course.query.get(course_id)
    if not course:
        return error("Course not found", 404)

    # optional: check instructor owns the course or is admin
    if request.user.role == 'instructor' and course.instructor_id != request.user.id:
        return error("You are not instructor of this course", 403)

    a = Assignment(title=title, description=description, course_id=course_id)
    if due_date:
        from datetime import datetime
        try:
            a.due_date = datetime.fromisoformat(due_date)
        except Exception:
            pass
    db.session.add(a)
    db.session.commit()
    return jsonify(success(a.to_dict(), "Assignment created")), 201

@assignment_bp.route('/course/<int:course_id>', methods=['GET'])
@login_required
def assignments_for_course(course_id):
    assignments = Assignment.query.filter_by(course_id=course_id).all()
    return jsonify(success([a.to_dict() for a in assignments])), 200

@assignment_bp.route('/<int:assignment_id>', methods=['GET'])
@login_required
def get_assignment(assignment_id):
    a = Assignment.query.get_or_404(assignment_id)
    return jsonify(success(a.to_dict())), 200

@assignment_bp.route('/<int:assignment_id>', methods=['PUT'])
@roles_required('instructor', 'admin')
def update_assignment(assignment_id):
    a = Assignment.query.get_or_404(assignment_id)
    data = request.get_json() or {}
    a.title = data.get('title', a.title)
    a.description = data.get('description', a.description)
    db.session.commit()
    return jsonify(success(a.to_dict(), "Assignment updated")), 200

@assignment_bp.route('/<int:assignment_id>', methods=['DELETE'])
@roles_required('instructor', 'admin')
def delete_assignment(assignment_id):
    a = Assignment.query.get_or_404(assignment_id)
    db.session.delete(a)
    db.session.commit()
    return jsonify(success(None, "Assignment deleted")), 200

@assignment_bp.route('/all', methods=['GET'])
@roles_required('instructor', 'admin', 'student')
def get_all_assignments():
    assignments = Assignment.query.all()
    return jsonify(success([a.to_dict() for a in assignments], "All assignments fetched")), 200

