# """
# Modèle Project - Représente un projet logiciel
# """

from app.extensions import db
from datetime import datetime

class Project(db.Model):
    __tablename__ = 'projects'
    
    # Colonnes de la table
    project_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    project_name = db.Column(db.String(255), nullable=False, index=True)
    project_start_date = db.Column(db.Date, nullable=False)
    client_deadline = db.Column(db.Date, nullable=False, index=True)
    actual_project_end_date = db.Column(db.Date, nullable=True)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relations
    sprints = db.relationship('Sprint', backref='project', lazy=True, cascade='all, delete-orphan')
    members = db.relationship('ProjectMember', backref='project', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        # """Convertit l'objet en dictionnaire"""
        return {
            'project_id': self.project_id,
            'project_name': self.project_name,
            'project_start_date': self.project_start_date.isoformat() if self.project_start_date else None,
            'client_deadline': self.client_deadline.isoformat() if self.client_deadline else None,
            'actual_project_end_date': self.actual_project_end_date.isoformat() if self.actual_project_end_date else None,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
    
    def __repr__(self):
        return f'<Project {self.project_name}>'

