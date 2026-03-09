# """
# Modèle ProjectMember - Table de liaison entre users et projects
# """

from app.extensions import db
from datetime import datetime

class ProjectMember(db.Model):
    __tablename__ = 'project_members'
    
    # Colonnes de la table
    project_member_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    project_id = db.Column(db.Integer, db.ForeignKey('projects.project_id', ondelete='CASCADE'), nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id', ondelete='CASCADE'), nullable=False, index=True)
    role_in_project = db.Column(db.Enum('Owner', 'Scrum Master', 'Developer', 'QA', 'Designer'), default='Developer')
    joined_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        # """Convertit l'objet en dictionnaire"""
        return {
            'project_member_id': self.project_member_id,
            'project_id': self.project_id,
            'user_id': self.user_id,
            'role_in_project': self.role_in_project,
            'joined_at': self.joined_at.isoformat() if self.joined_at else None
        }
    
    def __repr__(self):
        return f'<ProjectMember user_id={self.user_id} project_id={self.project_id}>'