# """
# Import de tous les blueprints
# """

from .auth_routes import auth_bp
from .user_routes import user_bp
from .project_routes import project_bp
from .sprint_routes import sprint_bp
from .task_routes import task_bp
from .ml_routes import ml_bp

__all__ = [
    'auth_bp',
    'user_bp',
    'project_bp',
    'sprint_bp',
    'task_bp',
    'ml_bp'
]

