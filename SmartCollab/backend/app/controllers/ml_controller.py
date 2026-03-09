# """
# Controller ML - Gère les requêtes de prédiction ML
# """

from flask import request, jsonify
from flask_jwt_extended import jwt_required
from app.services.ml_service import MLService

class MLController:
    
    @staticmethod
    @jwt_required()
    def predict_task_risk():
        # """
        # POST /api/ml/predict-risk
        # Fait une prédiction de risque pour une tâche
        # """
        try:
            data = request.get_json()
            
            # Vérifier les champs nécessaires
            required_fields = [
                'task_complexity',
                'required_experience_level',
                'task_priority',
                'estimated_time_hours',
                'user_experience_on_this_skill',
                'user_skill_mastery',
                'user_workload'
            ]
            
            for field in required_fields:
                if field not in data:
                    return jsonify({'error': f'Champ manquant: {field}'}), 400
            
            # Faire la prédiction
            prediction = MLService.predict_task_risk(data)
            
            return jsonify({
                'prediction': prediction
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_model_info():
        # """
        # GET /api/ml/model-info
        # Retourne les informations sur le modèle ML
        # """
        try:
            # Charger le modèle si pas encore fait
            if MLService.model is None:
                MLService.load_model()
            
            model_loaded = MLService.model is not None
            
            return jsonify({
                'model_loaded': model_loaded,
                'model_version': '1.0',
                'features': [
                    'task_complexity',
                    'required_experience_level',
                    'task_priority',
                    'estimated_time_hours',
                    'user_experience_on_this_skill',
                    'user_skill_mastery',
                    'user_workload'
                ]
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_task_predictions(task_id):
        # """
        # GET /api/ml/predictions/<task_id>
        # Récupère tous les prédictions pour une tâche
        # """
        try:
            from app.models.ml_prediction import MLPrediction
            from app.models.task import Task
            
            # Vérifier que la tâche existe
            task = Task.query.get(task_id)
            if not task:
                return jsonify({'error': 'Tâche introuvable'}), 404
            
            # Récupérer les prédictions
            # Order by creation timestamp (created_at) to match model field
            predictions = MLPrediction.query.filter_by(task_id=task_id).order_by(MLPrediction.created_at.desc()).all()
            predictions_list = [p.to_dict() for p in predictions]
            
            return jsonify({
                'predictions': predictions_list,
                'total': len(predictions_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500