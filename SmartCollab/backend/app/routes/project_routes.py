# """
# Routes projets
# """

from flask import Blueprint
from app.controllers.project_controller import ProjectController
from app.controllers.sprint_controller import SprintController
from app.controllers.task_controller import TaskController

# Créer le blueprint
project_bp = Blueprint('projects', __name__)

# Créer un projet
@project_bp.route('', methods=['POST'])
def create_project():
    # """POST /api/projects - Créer un projet"""
    return ProjectController.create_project()

# Liste des projets
@project_bp.route('', methods=['GET'])
def get_all_projects():
    # """GET /api/projects - Liste des projets"""
    return ProjectController.get_all_projects()

# Projet par ID
@project_bp.route('/<int:project_id>', methods=['GET'])
def get_project_by_id(project_id):
    # """GET /api/projects/<project_id> - Projet par ID"""
    return ProjectController.get_project_by_id(project_id)

# Mettre à jour un projet
@project_bp.route('/<int:project_id>', methods=['PUT'])
def update_project(project_id):
    # """PUT /api/projects/<project_id> - Mettre à jour un projet"""
    return ProjectController.update_project(project_id)

# Supprimer un projet
@project_bp.route('/<int:project_id>', methods=['DELETE'])
def delete_project(project_id):
    # """DELETE /api/projects/<project_id> - Supprimer un projet"""
    return ProjectController.delete_project(project_id)

# Membres du projet
@project_bp.route('/<int:project_id>/members', methods=['GET'])
def get_project_members(project_id):
    # """GET /api/projects/<project_id>/members - Membres du projet"""
    return ProjectController.get_project_members(project_id)

# Ajouter un membre au projet
@project_bp.route('/<int:project_id>/members', methods=['POST'])
def add_project_member(project_id):
    # """POST /api/projects/<project_id>/members - Ajouter un membre"""
    return ProjectController.add_project_member(project_id)

# Retirer un membre du projet
@project_bp.route('/<int:project_id>/members/<int:user_id>', methods=['DELETE'])
def remove_project_member(project_id, user_id):
    # """DELETE /api/projects/<project_id>/members/<user_id> - Retirer un membre"""
    return ProjectController.remove_project_member(project_id, user_id)

# Sprints d'un projet (GET /api/projects/<project_id>/sprints)
@project_bp.route('/<int:project_id>/sprints', methods=['GET'])
def get_project_sprints(project_id):
    # """GET /api/projects/<project_id>/sprints - Sprints du projet"""
    return SprintController.get_sprints_by_project(project_id)

# Tâches d'un projet (GET /api/projects/<project_id>/tasks)
@project_bp.route('/<int:project_id>/tasks', methods=['GET'])
def get_project_tasks(project_id):
    # """GET /api/projects/<project_id>/tasks - Tâches du projet"""
    return TaskController.get_tasks_by_project(project_id)