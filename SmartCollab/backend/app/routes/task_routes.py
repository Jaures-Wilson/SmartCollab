# """
# Routes tâches
# """

from flask import Blueprint
from app.controllers.task_controller import TaskController

# Créer le blueprint
task_bp = Blueprint('tasks', __name__)

# Toutes les tâches
@task_bp.route('', methods=['GET'])
def get_all_tasks():
    # """GET /api/tasks - Toutes les tâches"""
    return TaskController.get_all_tasks()

# Créer une tâche
@task_bp.route('', methods=['POST'])
def create_task():
    # """POST /api/tasks - Créer une tâche"""
    return TaskController.create_task()

# Tâches d'un projet
@task_bp.route('/project/<int:project_id>', methods=['GET'])
def get_tasks_by_project(project_id):
    # """GET /api/tasks/project/<project_id> - Tâches d'un projet"""
    return TaskController.get_tasks_by_project(project_id)

# Tâche par ID
@task_bp.route('/<int:task_id>', methods=['GET'])
def get_task_by_id(task_id):
    # """GET /api/tasks/<task_id> - Tâche par ID"""
    return TaskController.get_task_by_id(task_id)

# Mettre à jour une tâche
@task_bp.route('/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    # """PUT /api/tasks/<task_id> - Mettre à jour une tâche"""
    return TaskController.update_task(task_id)

# Supprimer une tâche
@task_bp.route('/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    # """DELETE /api/tasks/<task_id> - Supprimer une tâche"""
    return TaskController.delete_task(task_id)

# Changer le statut d'une tâche
@task_bp.route('/<int:task_id>/status', methods=['PATCH'])
def update_task_status(task_id):
    # """PATCH /api/tasks/<task_id>/status - Changer le statut"""
    return TaskController.update_task_status(task_id)

# Ajouter un commentaire
@task_bp.route('/<int:task_id>/comments', methods=['POST'])
def add_task_comment(task_id):
    # """POST /api/tasks/<task_id>/comments - Ajouter un commentaire"""
    return TaskController.add_task_comment(task_id)

# Récupérer les commentaires
@task_bp.route('/<int:task_id>/comments', methods=['GET'])
def get_task_comments(task_id):
    # """GET /api/tasks/<task_id>/comments - Récupérer les commentaires"""
    return TaskController.get_task_comments(task_id)