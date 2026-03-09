# """
# Modèle Task - Représente une tâche (user story ou travail technique)
# """

from app.extensions import db
from datetime import datetime

class Task(db.Model):
    __tablename__ = 'tasks'
    
    # Colonnes de la table
    task_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    task_name = db.Column(db.String(255), nullable=False)
    task_type = db.Column(db.String(50), nullable=False)  # Enum: 'Frontend', 'Backend', 'Mobile', 'QA', 'DevOps', 'DataScience', 'UXDesign', 'Testing', 'Documentation'
    task_complexity = db.Column(db.Integer, nullable=False)
    required_experience_level = db.Column(db.Integer, nullable=False)
    task_priority = db.Column(db.Integer, nullable=False)
    estimated_time_hours = db.Column(db.Numeric(6, 2), nullable=False)
    actual_time_hours = db.Column(db.Numeric(6, 2), nullable=True)
    
    # Dates
    start_date = db.Column(db.Date, nullable=False)
    end_date = db.Column(db.Date, nullable=True)
    
    # Statut et étape
    task_status = db.Column(db.String(50), default='InProgress')  # Enum: 'InProgress', 'Completed', 'Late'
    task_stage = db.Column(db.String(50), default='Backlog')  # Enum: 'Backlog', 'In Progress', 'Code Review', 'Testing', 'Done'
    
    # Prédictions ML
    ai_risk_score = db.Column(db.Numeric(5, 2), nullable=True)
    ai_recommended_assignee = db.Column(db.Integer, db.ForeignKey('users.user_id', ondelete='SET NULL'), nullable=True)
    
    # Description optionnelle
    task_description = db.Column(db.Text, nullable=True)
    
    # Relations
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id', ondelete='RESTRICT'), nullable=False, index=True)
    project_id = db.Column(db.Integer, db.ForeignKey('projects.project_id', ondelete='CASCADE'), nullable=False, index=True)
    sprint_id = db.Column(db.Integer, db.ForeignKey('sprints.sprint_id', ondelete='RESTRICT'), nullable=False, index=True)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relations utilisateurs (explicites pour éviter l'ambiguïté)
    user = db.relationship('User', foreign_keys=[user_id], backref='assigned_tasks')
    recommended_user = db.relationship('User', foreign_keys=[ai_recommended_assignee], backref='recommended_for_tasks')
    
    # Relations avec autres entités
    comments = db.relationship('TaskComment', backref='task', lazy=True, cascade='all, delete-orphan')
    history = db.relationship('TaskHistory', backref='task', lazy=True, cascade='all, delete-orphan')
    predictions = db.relationship('MLPrediction', backref='task', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        # """Convertit l'objet en dictionnaire"""
        return {
            'task_id': self.task_id,
            'task_name': self.task_name,
            'task_type': self.task_type,
            'task_complexity': self.task_complexity,
            'required_experience_level': self.required_experience_level,
            'task_priority': self.task_priority,
            'estimated_time_hours': float(self.estimated_time_hours) if self.estimated_time_hours else None,
            'actual_time_hours': float(self.actual_time_hours) if self.actual_time_hours else None,
            'task_status': self.task_status,
            'task_stage': self.task_stage,
            'ai_risk_score': float(self.ai_risk_score) if self.ai_risk_score else None,
            'ai_recommended_assignee': self.ai_recommended_assignee,
            'task_description': self.task_description,
            'start_date': self.start_date.isoformat() if self.start_date else None,
            'end_date': self.end_date.isoformat() if self.end_date else None,
            'user_id': self.user_id,
            'project_id': self.project_id,
            'sprint_id': self.sprint_id,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
    
    def __repr__(self):
        return f'<Task {self.task_name}>'
