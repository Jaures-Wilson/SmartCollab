# """
# Décorateurs personnalisés
# """

from functools import wraps
from flask import request, jsonify
from flask_jwt_extended import get_jwt_identity
from app.models.project_member import ProjectMember

def project_member_required(role=None):
    # """
    # Décorateur pour vérifier qu'un utilisateur est membre d'un projet
    # Args:
    #     role: rôle requis ('Owner', 'Scrum Master', etc.) - optionnel
    # Usage:
    #     @project_member_required(role='Owner')
    #     def update_project(project_id):
    #         ...
    # """
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            # Récupérer l'ID de l'utilisateur depuis le token
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            # Récupérer le project_id depuis les arguments
            project_id = kwargs.get('project_id') or request.json.get('project_id')
            
            if not project_id:
                return jsonify({'error': 'project_id manquant'}), 400
            
            # Vérifier que l'utilisateur est membre
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Vous devez être membre du projet'}), 403
            
            # Vérifier le rôle si spécifié
            if role and membership.role != role:
                return jsonify({'error': f'Rôle requis: {role}'}), 403
            
            return func(*args, **kwargs)
        return wrapper
    return decorator

def log_action(action_type):
    # """
    # Décorateur pour logger les actions importantes
    # Usage:
    #     @log_action('task_created')
    #     def create_task():
    #         ...
    # """
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            # Exécuter la fonction
            result = func(*args, **kwargs)
            
            # Logger l'action
            print(f"[LOG] Action: {action_type} - User: {get_jwt_identity()}")
            
            return result
        return wrapper
    return decorator