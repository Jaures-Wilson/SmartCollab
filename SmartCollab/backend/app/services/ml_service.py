# """
# Service ML - Charge le modèle et fait des prédictions
# """

import os
import joblib
import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder
from app.models.ml_prediction import MLPrediction
from app.extensions import db

class MLService:
    
    # Chemin vers les fichiers du modèle
    MODEL_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'ml_model'))
    MODEL_PATH = os.path.join(MODEL_DIR, 'smartcollab_model.pkl')
    SCALER_PATH = os.path.join(MODEL_DIR, 'scaler.pkl')
    LABEL_ENCODERS_PATH = os.path.join(MODEL_DIR, 'label_encoders.pkl')
    
    model = None
    scaler = None
    label_encoders = {}
    feature_names = []
    
    @classmethod
    def load_model(cls):
        # """Charge le modèle ML depuis le disque"""
        try:
            # Vérifier que le fichier existe et n'est pas vide
            if os.path.exists(cls.MODEL_PATH) and os.path.getsize(cls.MODEL_PATH) > 0:
                cls.model = joblib.load(cls.MODEL_PATH)
                print("✅ Modèle ML chargé avec succès")
            else:
                if os.path.exists(cls.MODEL_PATH) and os.path.getsize(cls.MODEL_PATH) == 0:
                    print(f"❌ Modèle trouvé mais vide (0 octets): {cls.MODEL_PATH}")
                    print(f"💡 Veuillez copier les fichiers depuis ml_training/model/ vers backend/ml_model/")
                else:
                    print(f"❌ Modèle introuvable: {cls.MODEL_PATH}")
            
            # Vérifier que le fichier existe et n'est pas vide
            if os.path.exists(cls.SCALER_PATH) and os.path.getsize(cls.SCALER_PATH) > 0:
                cls.scaler = joblib.load(cls.SCALER_PATH)
                print("✅ Scaler chargé avec succès")
            else:
                if os.path.exists(cls.SCALER_PATH) and os.path.getsize(cls.SCALER_PATH) == 0:
                    print(f"⚠️ Scaler trouvé mais vide (0 octets): {cls.SCALER_PATH}")
                    print(f"💡 Veuillez copier les fichiers depuis ml_training/model/ vers backend/ml_model/")
                else:
                    print(f"⚠️ Scaler introuvable: {cls.SCALER_PATH}")
            
            # Charger les label encoders si disponibles
            if os.path.exists(cls.LABEL_ENCODERS_PATH) and os.path.getsize(cls.LABEL_ENCODERS_PATH) > 0:
                cls.label_encoders = joblib.load(cls.LABEL_ENCODERS_PATH)
                print("✅ Label encoders chargés avec succès")
            
            # Définir les noms des features (doit matcher exactement le modèle)
            cls.feature_names = [
                'task_complexity',
                'required_experience_level',
                'task_type_encoded',
                'task_priority',
                'estimated_time_hours',
                'primary_skill_mastery_score',
                'work_commitment_score',
                'primary_skill_experience_months',
                'weekly_sprint_available_hours',
                'skill_match',
                'experience_gap',
                'complexity_to_mastery_ratio',
                'has_secondary_skill',
                'workload_ratio',
                'experience_score',
                'weighted_complexity'
            ]
            
        except Exception as e:
            print(f"❌ Erreur lors du chargement du modèle: {str(e)}")
            import traceback
            traceback.print_exc()
    
    @classmethod
    def create_features(cls, task_data):
        # """
        # Crée toutes les features dérivées à partir des données brutes
        # """
        # Initialiser avec les features simples
        features = {
            'task_complexity': task_data.get('task_complexity', 3),
            'required_experience_level': task_data.get('required_experience_level', 5),
            'task_type': task_data.get('task_type', 'Backend'),
            'task_priority': task_data.get('task_priority', 3),
            'estimated_time_hours': task_data.get('estimated_time_hours', 8.0),
            'primary_skill_mastery_score': task_data.get('primary_skill_mastery_score', 5.0),
            'work_commitment_score': task_data.get('work_commitment_score', 7.0),
            'primary_skill_experience_months': task_data.get('primary_skill_experience_months', 12),
            'weekly_sprint_available_hours': task_data.get('weekly_sprint_available_hours', 30),
            'has_secondary_skill': task_data.get('has_secondary_skill', 0),
        }
        
        # Feature engineering : créer les features dérivées
        # Feature 1: Ratio complexité / maîtrise
        features['complexity_to_mastery_ratio'] = features['task_complexity'] / (features['primary_skill_mastery_score'] + 1)
        
        # Feature 2: Écart entre le niveau requis et la maîtrise
        features['experience_gap'] = features['required_experience_level'] - features['primary_skill_mastery_score']
        
        # Feature 3: Ratio temps estimé / heures disponibles
        features['workload_ratio'] = features['estimated_time_hours'] / (features['weekly_sprint_available_hours'] + 1)
        
        # Feature 4: Score composite d'expérience
        features['experience_score'] = (
            features['primary_skill_mastery_score'] * 0.6 + 
            features['work_commitment_score'] * 0.4
        )
        
        # Feature 5: Complexité ajustée par priorité
        features['weighted_complexity'] = features['task_complexity'] * (features['task_priority'] / 3)
        
        # Feature 6: Skill match (supposé au même nombre de mois d'expérience = match)
        features['skill_match'] = 1 if features['primary_skill_experience_months'] >= features['required_experience_level'] * 3 else 0
        
        # Encoder task_type
        if 'task_type' in cls.label_encoders:
            try:
                features['task_type_encoded'] = cls.label_encoders['task_type'].transform([features['task_type']])[0]
            except:
                # Si task_type n'est pas dans le label encoder, utiliser une valeur par défaut
                features['task_type_encoded'] = 0
        else:
            # Si pas de label encoder chargé, encoder manuellement
            task_types = ['Frontend', 'Backend', 'Mobile', 'QA', 'DevOps', 'DataScience', 'UXDesign', 'Testing', 'Documentation']
            features['task_type_encoded'] = task_types.index(features['task_type']) if features['task_type'] in task_types else 1
        
        return features
    
    @classmethod
    def predict_task_risk(cls, task_data):
        # """
        # Prédit le risque de retard pour une tâche
        # Args:
        #     task_data: dict avec les features de la tâche
        # Returns:
        #     dict: {'predicted_is_late': bool, 'confidence_score': float}
        # """
        # Charger le modèle si pas encore fait
        if cls.model is None:
            cls.load_model()
        
        # Si le modèle n'est toujours pas chargé, retourner une prédiction par défaut
        if cls.model is None:
            return {
                'predicted_is_late': False,
                'confidence_score': 0.5,
                'error': 'Modèle ML non disponible'
            }
        
        try:
            # Créer toutes les features dérivées
            features_dict = cls.create_features(task_data)
            
            # Construire le DataFrame avec les features dans le bon ordre
            features_values = [features_dict[name] if name in features_dict else 0 for name in cls.feature_names]
            df = pd.DataFrame([features_values], columns=cls.feature_names)
            
            # Normaliser si scaler disponible
            if cls.scaler is not None:
                df_scaled = cls.scaler.transform(df)
            else:
                df_scaled = df.values
            
            # Faire la prédiction
            prediction = cls.model.predict(df_scaled)[0]
            confidences = cls.model.predict_proba(df_scaled)[0]
            confidence = float(confidences[1] if prediction else confidences[0])
            
            return {
                'predicted_is_late': bool(prediction),
                'confidence_score': confidence,
                'predicted_risk_score': confidence * 100
            }
            
        except Exception as e:
            print(f"Erreur lors de la prédiction: {str(e)}")
            import traceback
            traceback.print_exc()
            return {
                'predicted_is_late': False,
                'confidence_score': 0.5,
                'error': str(e)
            }
    
    @classmethod
    def save_prediction(cls, task_id, prediction_result):
        # """
        # Sauvegarde la prédiction dans la base de données
        # """
        try:
            risk_score = prediction_result.get('predicted_risk_score', prediction_result.get('confidence_score', 0.5) * 100)
            confidence_score = prediction_result.get('confidence_score', 0.5) * 100
            
            new_prediction = MLPrediction(
                task_id=task_id,
                predicted_risk_score=float(risk_score),
                prediction_confidence=float(confidence_score),
                predicted_delay_probability=float(risk_score),
                model_version='1.0',
                features_used=None,
                actual_outcome='Unknown'
            )
            db.session.add(new_prediction)
            db.session.commit()
            return {'predicted_risk_score': risk_score}
        except Exception as e:
            print(f"Erreur sauvegarde prédiction: {str(e)}")
            import traceback
            traceback.print_exc()
            return {}

