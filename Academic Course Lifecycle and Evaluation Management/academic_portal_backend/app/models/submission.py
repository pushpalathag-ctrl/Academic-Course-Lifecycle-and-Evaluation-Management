from app.database import db

class Submission(db.Model):
    __tablename__ = 'submissions'
    id = db.Column(db.Integer, primary_key=True)
    assignment_id = db.Column(db.Integer, db.ForeignKey('assignments.id'), nullable=False)
    student_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    file_path = db.Column(db.String(500), nullable=True)
    content = db.Column(db.Text, nullable=True)  # for text submissions
    submitted_at = db.Column(db.DateTime, server_default=db.func.now())
    graded = db.Column(db.Boolean, default=False)

    grade = db.relationship('Grade', backref='submission', uselist=False)

    def to_dict(self):
        return {
            "id": self.id,
            "assignment_id": self.assignment_id,
            "student_id": self.student_id,
            "file_path": self.file_path,
            "content": self.content,
            "submitted_at": self.submitted_at.isoformat(),
            "graded": self.graded
        }
