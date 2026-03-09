# """
# Modèle MLPrediction - Stocke les prédictions du modèle ML
# """

from app.extensions import db
from datetime import datetime
import json

class MLPrediction(db.Model):
    __tablename__ = 'ml_predictions'
    
    # Colonnes de la table
    prediction_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    task_id = db.Column(db.Integer, db.ForeignKey('tasks.task_id', ondelete='CASCADE'), nullable=False, index=True)
    predicted_risk_score = db.Column(db.Float, nullable=False)  # Score entre 0 et 100
    prediction_confidence = db.Column(db.Float, nullable=False)  # Confiance entre 0 et 100
    predicted_delay_probability = db.Column(db.Float, nullable=True)  # Probabilité de retard 0-100
    recommended_assignee_id = db.Column(db.Integer, db.ForeignKey('users.user_id', ondelete='SET NULL'), nullable=True)
    model_version = db.Column(db.String(50), nullable=False)
    features_used = db.Column(db.JSON, nullable=True)  # Features utilisées pour la prédiction
    actual_outcome = db.Column(db.String(20), default='Unknown')  # OnTime, Late, Unknown
    
    # Timestamp
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    
    def to_dict(self):
        # """Convertit l'objet en dictionnaire"""
        return {
            'prediction_id': self.prediction_id,
            'task_id': self.task_id,
            'predicted_risk_score': float(self.predicted_risk_score),
            'prediction_confidence': float(self.prediction_confidence),
            'predicted_delay_probability': float(self.predicted_delay_probability) if self.predicted_delay_probability else None,
            'recommended_assignee_id': self.recommended_assignee_id,
            'model_version': self.model_version,
            'features_used': self.features_used,
            'actual_outcome': self.actual_outcome,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
    
    def __repr__(self):
        return f'<MLPrediction task_id={self.task_id} risk_score={self.predicted_risk_score}>'