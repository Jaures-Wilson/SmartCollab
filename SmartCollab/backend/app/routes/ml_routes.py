# """
# Routes Machine Learning
# """

from flask import Blueprint
from app.controllers.ml_controller import MLController

# Créer le blueprint
ml_bp = Blueprint('ml', __name__)

# Prédiction de risque
@ml_bp.route('/predict', methods=['POST'])
def predict_task_risk():
    # """POST /api/ml/predict - Prédire le risque de retard"""
    return MLController.predict_task_risk()

# Informations sur le modèle
@ml_bp.route('/model-info', methods=['GET'])
def get_model_info():
    # """GET /api/ml/model-info - Informations sur le modèle ML"""
    return MLController.get_model_info()

# Prédictions pour une tâche
@ml_bp.route('/predictions/<int:task_id>', methods=['GET'])
def get_task_predictions(task_id):
    # """GET /api/ml/predictions/<task_id> - Prédictions d'une tâche"""
    return MLController.get_task_predictions(task_id)