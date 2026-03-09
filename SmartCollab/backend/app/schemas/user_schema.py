# """
# Schémas de validation pour les utilisateurs
# """

from marshmallow import Schema, fields, validates, ValidationError
import re

class UserRegistrationSchema(Schema):
    # """Schéma pour l'inscription d'un utilisateur"""
    
    full_name = fields.Str(required=True, error_messages={'required': 'Le nom complet est obligatoire'})
    email = fields.Email(required=True, error_messages={'required': 'L\'email est obligatoire'})
    phone_number = fields.Str(required=True)
    password = fields.Str(required=True, load_only=True)
    primary_skill = fields.Str(required=False)
    primary_skill_mastery_score = fields.Float(required=False)
    primary_skill_experience_months = fields.Int(required=False)
    weekly_sprint_available_hours = fields.Int(required=False)
    work_commitment_score = fields.Float(required=False)
    
    @validates('full_name')
    def validate_full_name(self, value):
        if len(value) < 3:
            raise ValidationError('Le nom doit contenir au moins 3 caractères')
    
    @validates('password')
    def validate_password(self, value):
        if len(value) < 8:
            raise ValidationError('Le mot de passe doit contenir au moins 8 caractères')
        
        if not re.search(r'[A-Z]', value):
            raise ValidationError('Le mot de passe doit contenir au moins une majuscule')
        
        if not re.search(r'[0-9]', value):
            raise ValidationError('Le mot de passe doit contenir au moins un chiffre')
    
    @validates('phone_number')
    def validate_phone(self, value):
        if not re.match(r'^\+?[0-9]{8,15}$', value):
            raise ValidationError('Numéro de téléphone invalide')

class UserLoginSchema(Schema):
    # """Schéma pour la connexion"""
    
    email = fields.Email(required=True)
    password = fields.Str(required=True, load_only=True)

class UserUpdateSchema(Schema):
    # """Schéma pour la mise à jour du profil"""
    
    full_name = fields.Str(required=False)
    phone_number = fields.Str(required=False)
    primary_skill = fields.Str(required=False)
    primary_skill_mastery_score = fields.Float(required=False)
    primary_skill_experience_months = fields.Int(required=False)
    secondary_skill = fields.Str(required=False)
    weekly_sprint_available_hours = fields.Int(required=False)
    work_commitment_score = fields.Float(required=False)