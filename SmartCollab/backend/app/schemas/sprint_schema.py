# """
# Schémas de validation pour les sprints
# """

from marshmallow import Schema, fields, validates, ValidationError, validates_schema

class SprintCreateSchema(Schema):
    # """Schéma pour la création d'un sprint"""
    
    sprint_name = fields.Str(required=True, error_messages={'required': 'Le nom du sprint est obligatoire'})
    sprint_start_date = fields.Date(required=True, format='%Y-%m-%d')
    sprint_end_date = fields.Date(required=True, format='%Y-%m-%d')
    project_id = fields.Int(required=True)
    
    @validates('sprint_name')
    def validate_sprint_name(self, value):
        if len(value) < 3:
            raise ValidationError('Le nom du sprint doit contenir au moins 3 caractères')
    
    @validates_schema
    def validate_dates(self, data, **kwargs):
        # """Validation croisée des dates"""
        start = data.get('sprint_start_date')
        end = data.get('sprint_end_date')
        
        if start and end:
            if end <= start:
                raise ValidationError('La date de fin doit être après la date de début')
            
            # Vérifier la durée (7-14 jours recommandé)
            duration = (end - start).days
            if duration < 7:
                raise ValidationError('Un sprint doit durer au moins 7 jours')
            if duration > 21:
                raise ValidationError('Un sprint ne devrait pas dépasser 21 jours')

class SprintUpdateSchema(Schema):
    # """Schéma pour la mise à jour d'un sprint"""
    
    sprint_name = fields.Str(required=False)
    sprint_end_date = fields.Date(required=False, format='%Y-%m-%d')