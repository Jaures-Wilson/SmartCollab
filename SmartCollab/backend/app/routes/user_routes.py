# """
# Routes utilisateurs
# """

from flask import Blueprint
from app.controllers.user_controller import UserController
from app.controllers.task_controller import TaskController

# Créer le blueprint
user_bp = Blueprint('users', __name__)

# Profil utilisateur connecté
@user_bp.route('/me', methods=['GET'])
def get_current_user():
    # """GET /api/users/me - Profil de l'utilisateur connecté"""
    return UserController.get_current_user()

# Mettre à jour le profil
@user_bp.route('/me', methods=['PUT'])
def update_profile():
    # """PUT /api/users/me - Mettre à jour le profil"""
    return UserController.update_profile()

# Liste de tous les utilisateurs
@user_bp.route('', methods=['GET'])
def get_all_users():
    # """GET /api/users - Liste des utilisateurs"""
    return UserController.get_all_users()

# Utilisateur par ID
@user_bp.route('/<int:user_id>', methods=['GET'])
def get_user_by_id(user_id):
    # """GET /api/users/<user_id> - Utilisateur par ID"""
    return UserController.get_user_by_id(user_id)

# Mettre à jour un utilisateur spécifique
@user_bp.route('/<int:user_id>', methods=['PUT'])
def update_user_by_id(user_id):
    # """PUT /api/users/<user_id> - Mettre à jour un utilisateur"""
    return UserController.update_user_by_id(user_id)

# Désactiver un utilisateur
@user_bp.route('/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    # """DELETE /api/users/<user_id> - Désactiver un utilisateur"""
    return UserController.delete_user(user_id)


# Réactiver un utilisateur (soft)
@user_bp.route('/<int:user_id>/reactivate', methods=['POST'])
def reactivate_user(user_id):
    # """POST /api/users/<user_id>/reactivate - Réactive un compte utilisateur"""
    return UserController.reactivate_user(user_id)

# Tâches d'un utilisateur
@user_bp.route('/<int:user_id>/tasks', methods=['GET'])
def get_user_tasks(user_id):
    # """GET /api/users/<user_id>/tasks - Tâches assignées à un utilisateur"""
    return TaskController.get_tasks_by_user(user_id)