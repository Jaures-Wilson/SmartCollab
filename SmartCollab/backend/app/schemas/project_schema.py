# """
# Schémas de validation pour les projets
# """

from marshmallow import Schema, fields, validates, ValidationError
from datetime import datetime

class ProjectCreateSchema(Schema):
    # """Schéma pour la création d'un projet"""
    
    project_name = fields.Str(required=True, error_messages={'required': 'Le nom du projet est obligatoire'})
    project_start_date = fields.Date(required=True, format='%Y-%m-%d')
    client_deadline = fields.Date(required=True, format='%Y-%m-%d')
    
    @validates('project_name')
    def validate_project_name(self, value):
        if len(value) < 3:
            raise ValidationError('Le nom du projet doit contenir au moins 3 caractères')
        if len(value) > 255:
            raise ValidationError('Le nom du projet ne peut pas dépasser 255 caractères')
    
    @validates('client_deadline')
    def validate_deadline(self, value):
        if value < datetime.now().date():
            raise ValidationError('La deadline doit être dans le futur')

class ProjectUpdateSchema(Schema):
    # """Schéma pour la mise à jour d'un projet"""
    
    project_name = fields.Str(required=False)
    client_deadline = fields.Date(required=False, format='%Y-%m-%d')
    actual_project_end_date = fields.Date(required=False, format='%Y-%m-%d', allow_none=True)