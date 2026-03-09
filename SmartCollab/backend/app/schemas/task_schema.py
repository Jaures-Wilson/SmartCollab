# """
# Schémas de validation pour les tâches
# """

from marshmallow import Schema, fields, validates, ValidationError
from app.utils.constants import TASK_TYPES, TASK_STATUSES

class TaskCreateSchema(Schema):
    # """Schéma pour la création d'une tâche"""
    
    task_name = fields.Str(required=True)
    task_type = fields.Str(required=True)
    task_complexity = fields.Int(required=True)
    required_experience_level = fields.Int(required=True)
    task_priority = fields.Int(required=True)
    estimated_time_hours = fields.Float(required=True)
    task_description = fields.Str(required=False, allow_none=True)
    task_status = fields.Str(required=False)
    task_stage = fields.Str(required=False)
    user_id = fields.Int(required=True)
    project_id = fields.Int(required=True)
    sprint_id = fields.Int(required=True)
    start_date = fields.Date(required=True, format='%Y-%m-%d')
    end_date = fields.Date(required=False, format='%Y-%m-%d', allow_none=True)
    
    @validates('task_name')
    def validate_task_name(self, value):
        if len(value) < 3:
            raise ValidationError('Le nom de la tâche doit contenir au moins 3 caractères')
    
    @validates('task_type')
    def validate_task_type(self, value):
        if value not in TASK_TYPES:
            raise ValidationError(f'Type de tâche invalide. Valeurs autorisées: {", ".join(TASK_TYPES)}')
    
    @validates('task_complexity')
    def validate_complexity(self, value):
        if not 1 <= value <= 7:
            raise ValidationError('La complexité doit être entre 1 et 7')
    
    @validates('required_experience_level')
    def validate_experience_level(self, value):
        if not 1 <= value <= 10:
            raise ValidationError('Le niveau d\'expérience doit être entre 1 et 10')
    
    @validates('task_priority')
    def validate_priority(self, value):
        if not 1 <= value <= 5:
            raise ValidationError('La priorité doit être entre 1 et 5')
    
    @validates('estimated_time_hours')
    def validate_estimated_time(self, value):
        if value <= 0:
            raise ValidationError('Le temps estimé doit être supérieur à 0')

class TaskUpdateSchema(Schema):
    # """Schéma pour la mise à jour d'une tâche"""
    
    task_name = fields.Str(required=False)
    task_status = fields.Str(required=False)
    task_stage = fields.Str(required=False)
    task_priority = fields.Int(required=False)
    estimated_time_hours = fields.Float(required=False)
    actual_time_hours = fields.Float(required=False)
    end_date = fields.Date(required=False, format='%Y-%m-%d', allow_none=True)
    
    @validates('task_status')
    def validate_status(self, value):
        if value and value not in TASK_STATUSES:
            raise ValidationError(f'Statut invalide. Valeurs autorisées: {", ".join(TASK_STATUSES)}')