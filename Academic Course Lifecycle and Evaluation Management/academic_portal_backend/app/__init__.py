import os
from flask import Flask
from flask_cors import CORS
from .database import db, migrate
from .config import Config


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # ✅ Enable CORS for frontend on localhost:3000
    CORS(
        app,
        resources={
            r"/*": {
                "origins": [
                    "http://localhost:3000",
                    "http://127.0.0.1:3000"
                ],
                "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
                "allow_headers": ["Authorization", "Content-Type"],
            }
        },
        supports_credentials=True
    )

    # ✅ Initialize database + migrations
    db.init_app(app)
    migrate.init_app(app, db)

    # ✅ Ensure upload folder exists
    upload_path = app.config.get('UPLOAD_FOLDER', 'uploads')
    os.makedirs(upload_path, exist_ok=True)

    # ✅ Import and register all blueprints
    with app.app_context():
        try:
            from app.routes import (
                auth_routes,
                course_routes,
                assignment_routes,
                submission_routes,
                grade_routes,
                admin_routes
            )

            # Register routes under /api
            app.register_blueprint(auth_routes.auth_bp, url_prefix="/api/auth")
            app.register_blueprint(course_routes.course_bp, url_prefix="/api/courses")
            app.register_blueprint(assignment_routes.assignment_bp, url_prefix="/api/assignments")
            app.register_blueprint(submission_routes.submission_bp, url_prefix="/api/submissions")
            app.register_blueprint(grade_routes.grade_bp, url_prefix="/api/grades")
            app.register_blueprint(admin_routes.admin_bp, url_prefix="/api/admin")

        except ImportError as e:
            raise ImportError(f"❌ Error importing blueprints: {e}")

    #  Health check endpoint
    @app.route("/api/health")
    def health():
        return {"status": "ok"}, 200

    return app
