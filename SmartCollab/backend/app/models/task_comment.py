# """
# Modèle TaskComment - Représente un commentaire sur une tâche
# """

from app.extensions import db
from datetime import datetime

class TaskComment(db.Model):
    __tablename__ = 'task_comments'
    
    # Colonnes de la table
    comment_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    task_id = db.Column(db.Integer, db.ForeignKey('tasks.task_id', ondelete='CASCADE'), nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id', ondelete='SET NULL'), nullable=True)
    comment_text = db.Column(db.Text, nullable=False)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relation avec User
    commenter = db.relationship('User', backref='comments', lazy=True)
    
    def to_dict(self):
        # """Convertit l'objet en dictionnaire"""
        return {
            'comment_id': self.comment_id,
            'task_id': self.task_id,
            'user_id': self.user_id,
            'comment_text': self.comment_text,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
    
    def __repr__(self):
        return f'<TaskComment {self.comment_id}>'