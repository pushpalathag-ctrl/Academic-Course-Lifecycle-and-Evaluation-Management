"""
This package contains all API route blueprints for the Academic Portal backend.
Each route module defines a Blueprint that is registered in app/__init__.py.
"""

from flask import Blueprint

# Optional: Create a placeholder blueprint (not required, but helps debugging)
routes_bp = Blueprint('routes_bp', __name__)

# You don't need to import all blueprints here.
# They're imported dynamically inside create_app() to avoid circular imports.
