# """
# Modèle Sprint - Représente un sprint Scrum
# """

from app.extensions import db
from datetime import datetime

class Sprint(db.Model):
    __tablename__ = 'sprints'
    
    # Colonnes de la table
    sprint_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    sprint_name = db.Column(db.String(100), nullable=False)
    sprint_start_date = db.Column(db.Date, nullable=False, index=True)
    sprint_end_date = db.Column(db.Date, nullable=False, index=True)
    project_id = db.Column(db.Integer, db.ForeignKey('projects.project_id', ondelete='CASCADE'), nullable=False, index=True)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relations
    tasks = db.relationship('Task', backref='sprint', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        # """Convertit l'objet en dictionnaire"""
        return {
            'sprint_id': self.sprint_id,
            'sprint_name': self.sprint_name,
            'sprint_start_date': self.sprint_start_date.isoformat() if self.sprint_start_date else None,
            'sprint_end_date': self.sprint_end_date.isoformat() if self.sprint_end_date else None,
            'project_id': self.project_id,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
    
    def get_duration_days(self):
        # """Calcule la durée du sprint en jours"""
        if self.sprint_start_date and self.sprint_end_date:
            delta = self.sprint_end_date - self.sprint_start_date
            return delta.days
        return 0
    
    def __repr__(self):
        return f'<Sprint {self.sprint_name}>'

