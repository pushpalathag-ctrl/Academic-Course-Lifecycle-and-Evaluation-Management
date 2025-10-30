from flask import Blueprint, jsonify
from app.utils.decorators import roles_required
from app.utils.response_formatter import success
from app.models.course import Course, Enrollment
from app.models.assignment import Assignment
from app.models.submission import Submission
from app.models.grade import Grade
from app.database import db

admin_bp = Blueprint('admin_bp', __name__)

@admin_bp.route('/reports/overview', methods=['GET'])
@roles_required('admin')
def overview_report():
    total_courses = Course.query.count()
    total_assignments = Assignment.query.count()
    total_submissions = Submission.query.count()
    total_enrollments = Enrollment.query.count()
    total_graded = Grade.query.count()

    data = {
        "total_courses": total_courses,
        "total_assignments": total_assignments,
        "total_submissions": total_submissions,
        "total_enrollments": total_enrollments,
        "total_graded": total_graded
    }
    return jsonify(success(data, "Overview report")), 200

@admin_bp.route('/reports/course/<int:course_id>', methods=['GET'])
@roles_required('admin')
def course_report(course_id):
    course = Course.query.get_or_404(course_id)
    assignments = Assignment.query.filter_by(course_id=course_id).all()
    assignment_ids = [a.id for a in assignments]
    submissions = Submission.query.filter(Submission.assignment_id.in_(assignment_ids)).all()
    graded = [s for s in submissions if s.graded]
    data = {
        "course": course.to_dict(),
        "num_assignments": len(assignments),
        "num_submissions": len(submissions),
        "num_graded": len(graded)
    }
    return jsonify(success(data, "Course report")), 200
