from app.database import db
from app.models.user import User

def seed(app):
    with app.app_context():
        if not User.query.filter_by(email='admin@example.com').first():
            admin = User(name='Admin', email='admin@example.com', role='admin')
            admin.set_password('admin123')
            db.session.add(admin)
        if not User.query.filter_by(email='instructor@example.com').first():
            ins = User(name='Instructor', email='instructor@example.com', role='instructor')
            ins.set_password('instructor123')
            db.session.add(ins)
        if not User.query.filter_by(email='student@example.com').first():
            stu = User(name='Student', email='student@example.com', role='student')
            stu.set_password('student123')
            db.session.add(stu)
        db.session.commit()
        print("Seeded default users.")
