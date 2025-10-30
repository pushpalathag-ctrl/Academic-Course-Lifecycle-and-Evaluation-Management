from flask import Blueprint, request, jsonify, current_app
from app.database import db
from app.models.user import User
from app.utils.jwt_handler import generate_token
from werkzeug.security import generate_password_hash, check_password_hash
from app.utils.response_formatter import success, error

# ✅ Blueprint must match the name used in __init__.py
auth_bp = Blueprint('auth', __name__)

# -------------------------------
# Register Route
# -------------------------------
@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role', 'student')

    # Validate required fields
    if not (name and email and password):
        return error("Name, email, and password are required", 400)

    # Check if user already exists
    if User.query.filter_by(email=email).first():
        return error("Email already registered", 400)

    # Create and save new user
    user = User(name=name, email=email, role=role)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    # Generate JWT token
    token = generate_token(user.id, user.role)

    return jsonify(success(
        {"token": token, "user": user.to_dict()},
        "Registration successful"
    )), 201


# -------------------------------
# Login Route
# -------------------------------
@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get('email')
    password = data.get('password')

    # Validate required fields
    if not (email and password):
        return error("Email and password required", 400)

    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return error("Invalid credentials", 401)

    token = generate_token(user.id, user.role)

    return jsonify(success(
        {"token": token, "user": user.to_dict()},
        "Login successful"
    )), 200
