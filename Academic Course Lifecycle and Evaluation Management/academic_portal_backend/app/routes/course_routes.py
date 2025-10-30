from flask import Blueprint, request, jsonify
from app.database import db
from app.models.course import Course, Enrollment
from app.models.user import User
from app.utils.decorators import login_required, roles_required
from app.utils.response_formatter import success, error

course_bp = Blueprint('course_bp', __name__)

@course_bp.route('/', methods=['GET'])
@login_required
def list_courses():
    courses = Course.query.all()
    return jsonify(success([c.to_dict() for c in courses])), 200

@course_bp.route('/', methods=['POST'])
@roles_required('instructor', 'admin')
def create_course():
    data = request.get_json() or {}
    code = data.get('code')
    title = data.get('title')
    description = data.get('description')
    instructor_id = data.get('instructor_id') or request.user.id

    if not (code and title):
        return error("code and title required", 400)

    course = Course(code=code, title=title, description=description, instructor_id=instructor_id)
    db.session.add(course)
    db.session.commit()
    return jsonify(success(course.to_dict(), "Course created")), 201

@course_bp.route('/<int:course_id>', methods=['GET'])
@login_required
def get_course(course_id):
    course = Course.query.get_or_404(course_id)
    return jsonify(success(course.to_dict())), 200

@course_bp.route('/<int:course_id>', methods=['PUT'])
@roles_required('instructor', 'admin')
def update_course(course_id):
    course = Course.query.get_or_404(course_id)
    data = request.get_json() or {}
    course.code = data.get('code', course.code)
    course.title = data.get('title', course.title)
    course.description = data.get('description', course.description)
    db.session.commit()
    return jsonify(success(course.to_dict(), "Course updated")), 200

@course_bp.route('/<int:course_id>', methods=['DELETE'])
@roles_required('admin')
def delete_course(course_id):
    course = Course.query.get_or_404(course_id)
    db.session.delete(course)
    db.session.commit()
    return jsonify(success(None, "Course deleted")), 200

@course_bp.route('/<int:course_id>/enroll', methods=['POST'])
@roles_required('student')
def enroll(course_id):
    course = Course.query.get_or_404(course_id)
    existing = Enrollment.query.filter_by(student_id=request.user.id, course_id=course_id).first()
    if existing:
        return error("Already enrolled", 400)
    enroll = Enrollment(student_id=request.user.id, course_id=course_id)
    db.session.add(enroll)
    db.session.commit()
    return jsonify(success({"enrollment_id": enroll.id}, "Enrolled")), 200

@course_bp.route('/<int:course_id>/withdraw', methods=['POST'])
@roles_required('student')
def withdraw(course_id):
    enrollment = Enrollment.query.filter_by(student_id=request.user.id, course_id=course_id).first()
    if not enrollment:
        return error("Not enrolled", 400)
    db.session.delete(enrollment)
    db.session.commit()
    return jsonify(success(None, "Withdrawn")), 200
