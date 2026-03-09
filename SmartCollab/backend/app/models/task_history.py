# """
# Modèle TaskHistory - Historique des modifications de tâches
# """

from app.extensions import db
from datetime import datetime

class TaskHistory(db.Model):
    __tablename__ = 'task_history'
    
    # Colonnes de la table
    history_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    task_id = db.Column(db.Integer, db.ForeignKey('tasks.task_id', ondelete='CASCADE'), nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id', ondelete='SET NULL'), nullable=True)
    action_type = db.Column(db.String(50), nullable=False)
    old_value = db.Column(db.Text, nullable=True)
    new_value = db.Column(db.Text, nullable=True)
    
    # Timestamp
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relation avec User
    modifier = db.relationship('User', backref='task_modifications', lazy=True)
    
    def to_dict(self):
        # """Convertit l'objet en dictionnaire"""
        return {
            'history_id': self.history_id,
            'task_id': self.task_id,
            'user_id': self.user_id,
            'action_type': self.action_type,
            'old_value': self.old_value,
            'new_value': self.new_value,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
    
    def __repr__(self):
        return f'<TaskHistory {self.action_type}>'