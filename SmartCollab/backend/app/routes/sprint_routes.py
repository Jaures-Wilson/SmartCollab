# """
# Routes sprints
# """

from flask import Blueprint
from app.controllers.sprint_controller import SprintController

# Créer le blueprint
sprint_bp = Blueprint('sprints', __name__)

# Tous les sprints (avec filtrage optionnel par project_id)
@sprint_bp.route('', methods=['GET'])
def get_all_sprints():
    # """GET /api/sprints - Tous les sprints"""
    return SprintController.get_all_sprints()

# Créer un sprint
@sprint_bp.route('', methods=['POST'])
def create_sprint():
    # """POST /api/sprints - Créer un sprint"""
    return SprintController.create_sprint()

# Sprints d'un projet (compatible avec guide API)
@sprint_bp.route('/project/<int:project_id>', methods=['GET'])
def get_sprints_by_project(project_id):
    # """GET /api/sprints/project/<project_id> - Sprints d'un projet"""
    return SprintController.get_sprints_by_project(project_id)

# Sprint par ID
@sprint_bp.route('/<int:sprint_id>', methods=['GET'])
def get_sprint_by_id(sprint_id):
    # """GET /api/sprints/<sprint_id> - Sprint par ID"""
    return SprintController.get_sprint_by_id(sprint_id)

# Mettre à jour un sprint
@sprint_bp.route('/<int:sprint_id>', methods=['PUT'])
def update_sprint(sprint_id):
    # """PUT /api/sprints/<sprint_id> - Mettre à jour un sprint"""
    return SprintController.update_sprint(sprint_id)

# Supprimer un sprint
@sprint_bp.route('/<int:sprint_id>', methods=['DELETE'])
def delete_sprint(sprint_id):
    # """DELETE /api/sprints/<sprint_id> - Supprimer un sprint"""
    return SprintController.delete_sprint(sprint_id)

# Tâches d'un sprint
@sprint_bp.route('/<int:sprint_id>/tasks', methods=['GET'])
def get_sprint_tasks(sprint_id):
    # """GET /api/sprints/<sprint_id>/tasks - Tâches du sprint"""
    return SprintController.get_sprint_tasks(sprint_id)