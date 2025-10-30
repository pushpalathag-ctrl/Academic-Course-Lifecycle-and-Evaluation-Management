from functools import wraps
from flask import request, jsonify
from app.utils.jwt_handler import decode_token
from app.models.user import User

def get_token_from_header():
    auth = request.headers.get('Authorization', None)
    if not auth:
        return None
    parts = auth.split()
    if parts[0].lower() != 'bearer' or len(parts) != 2:
        return None
    return parts[1]

def login_required(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        token = get_token_from_header()
        if not token:
            return jsonify({"error": "Authorization header missing"}), 401
        try:
            payload = decode_token(token)
        except Exception as e:
            return jsonify({"error": "Invalid or expired token", "detail": str(e)}), 401
        user = User.query.get(payload['user_id'])
        if not user:
            return jsonify({"error": "User not found"}), 401
        # attach user to request context
        request.user = user
        return f(*args, **kwargs)
    return wrapper

def roles_required(*allowed_roles):
    def decorator(f):
        @wraps(f)
        def wrapper(*args, **kwargs):
            token = get_token_from_header()
            if not token:
                return jsonify({"error": "Authorization header missing"}), 401
            try:
                payload = decode_token(token)
            except Exception as e:
                return jsonify({"error": "Invalid or expired token", "detail": str(e)}), 401
            if payload.get('role') not in allowed_roles:
                return jsonify({"error": "Permission denied"}), 403
            request.user = User.query.get(payload['user_id'])
            return f(*args, **kwargs)
        return wrapper
    return decorator
