from app.database import db

class Grade(db.Model):
    __tablename__ = 'grades'
    id = db.Column(db.Integer, primary_key=True)
    submission_id = db.Column(db.Integer, db.ForeignKey('submissions.id'), nullable=False)
    grader_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)  # instructor
    score = db.Column(db.Float, nullable=False)
    feedback = db.Column(db.Text, nullable=True)
    graded_at = db.Column(db.DateTime, server_default=db.func.now())

    def to_dict(self):
        return {
            "id": self.id,
            "submission_id": self.submission_id,
            "grader_id": self.grader_id,
            "score": self.score,
            "feedback": self.feedback,
            "graded_at": self.graded_at.isoformat()
        }
