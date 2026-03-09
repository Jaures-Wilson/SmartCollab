# """
# Middleware d'authentification JWT
# """

from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity
from flask import jsonify
from functools import wraps
from app.models.user import User

def admin_required():
    # """
    # Décorateur pour exiger le rôle admin
    # Usage: @admin_required()
    # """
    def wrapper(fn):
        @wraps(fn)
        def decorator(*args, **kwargs):
            verify_jwt_in_request()
            raw_identity = get_jwt_identity()
            try:
                user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            user = User.query.get(user_id)
            
            if not user or user.role != 'admin':
                return jsonify({'error': 'Accès réservé aux administrateurs'}), 403
            
            return fn(*args, **kwargs)
        return decorator
    return wrapper

def active_user_required():
    # """
    # Décorateur pour vérifier que le compte est actif
    # """
    def wrapper(fn):
        @wraps(fn)
        def decorator(*args, **kwargs):
            verify_jwt_in_request()
            raw_identity = get_jwt_identity()
            try:
                user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            user = User.query.get(user_id)
            
            if not user or not user.is_active:
                return jsonify({'error': 'Compte inactif'}), 403
            
            return fn(*args, **kwargs)
        return decorator
    return wrapper