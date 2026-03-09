# """
# Modèle User - Représente un utilisateur/développeur
# """

from app.extensions import db
from datetime import datetime

class User(db.Model):
    __tablename__ = 'users'
    
    # Colonnes de la table
    user_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    full_name = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)
    phone_number = db.Column(db.String(20), nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    
    # Compétences
    primary_skill = db.Column(db.String(50), nullable=False)
    primary_skill_mastery_score = db.Column(db.Numeric(3, 1), nullable=False)
    primary_skill_experience_months = db.Column(db.Integer, nullable=False)
    secondary_skill = db.Column(db.String(50), nullable=True)
    secondary_skill_mastery_score = db.Column(db.Numeric(3, 1), nullable=True)
    secondary_skill_experience_months = db.Column(db.Integer, nullable=True)
    
    # Disponibilité
    weekly_sprint_available_hours = db.Column(db.Integer, nullable=False)
    work_commitment_score = db.Column(db.Numeric(3, 1), nullable=False)
    
    # Rôle et statut
    role = db.Column(db.Enum('admin', 'member'), default='member')
    is_active = db.Column(db.Boolean, default=True)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relations
    # Note: assigned_tasks et recommended_for_tasks sont créés automatiquement par Task.backref
    project_memberships = db.relationship('ProjectMember', backref='user', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        # """Convertit l'objet en dictionnaire (sans le password)"""
        return {
            'user_id': self.user_id,
            'full_name': self.full_name,
            'email': self.email,
            'phone_number': self.phone_number,
            'primary_skill': self.primary_skill,
            'primary_skill_mastery_score': float(self.primary_skill_mastery_score),
            'primary_skill_experience_months': self.primary_skill_experience_months,
            'secondary_skill': self.secondary_skill,
            'secondary_skill_mastery_score': float(self.secondary_skill_mastery_score) if self.secondary_skill_mastery_score else None,
            'secondary_skill_experience_months': self.secondary_skill_experience_months,
            'weekly_sprint_available_hours': self.weekly_sprint_available_hours,
            'work_commitment_score': float(self.work_commitment_score),
            'role': self.role,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
    
    def __repr__(self):
        return f'<User {self.full_name}>'

