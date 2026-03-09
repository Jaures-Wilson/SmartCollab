"""
SmartCollab - Machine Learning Model Training Script
=====================================================
Ce script entraîne un modèle de prédiction de retard de tâches pour SmartCollab.
Objectif : Atteindre un score de précision > 0.75

Auteur: SmartCollab Team
Date: 2026
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import (
    accuracy_score, 
    precision_score, 
    recall_score, 
    f1_score,
    classification_report,
    confusion_matrix,
    roc_auc_score,
    roc_curve
)
import joblib
import matplotlib.pyplot as plt
import seaborn as sns
from datetime import datetime
import warnings
warnings.filterwarnings('ignore')

class SmartCollabMLTrainer:
    """
    Classe principale pour l'entraînement du modèle de prédiction de retards
    """
    
    def __init__(self, data_path='./'):
        """
        Initialise le trainer avec le chemin vers les datasets
        
        Args:
            data_path (str): Chemin vers le dossier contenant les CSV
        """
        self.data_path = data_path
        self.model = None
        self.scaler = StandardScaler()
        self.label_encoders = {}
        self.feature_names = []
        
    def load_data(self):
        """
        Charge et fusionne les datasets
        
        Returns:
            pd.DataFrame: Dataset complet fusionné
        """
        print("📂 Chargement des datasets...")
        
        # Charger les fichiers CSV
        tasks_df = pd.read_csv(f'{self.data_path}/tasks.csv')
        users_df = pd.read_csv(f'{self.data_path}/users.csv')
        sprints_df = pd.read_csv(f'{self.data_path}/sprints.csv')
        projects_df = pd.read_csv(f'{self.data_path}/projects.csv')
        
        print(f"   ✓ Tasks: {len(tasks_df)} lignes")
        print(f"   ✓ Users: {len(users_df)} lignes")
        print(f"   ✓ Sprints: {len(sprints_df)} lignes")
        print(f"   ✓ Projects: {len(projects_df)} lignes")
        
        # Filtrer uniquement les tâches terminées (Completed ou Late)
        completed_tasks = tasks_df[tasks_df['task_status'].isin(['Completed', 'Late'])].copy()
        print(f"\n📊 Tâches terminées disponibles: {len(completed_tasks)}")
        
        # Fusionner avec les utilisateurs
        df = completed_tasks.merge(users_df, on='user_id', how='left')
        
        # Fusionner avec les sprints (exclure project_id pour ne pas écraser celui des tasks)
        df = df.merge(sprints_df.drop(columns=['project_id']), on='sprint_id', how='left')
        
        # Fusionner avec les projets
        df = df.merge(projects_df, on='project_id', how='left')
        
        print(f"   ✓ Dataset fusionné: {len(df)} lignes\n")
        
        return df
    
    def feature_engineering(self, df):
        """
        Création des features pour le ML
        
        Args:
            df (pd.DataFrame): Dataset brut
            
        Returns:
            pd.DataFrame: Dataset avec features engineerées
        """
        print("🔧 Feature Engineering...")
        
        # Créer la variable cible
        df['is_late'] = (df['task_status'] == 'Late').astype(int)
        
        # Feature 1: Correspondance entre le type de tâche et la compétence principale
        df['skill_match'] = (df['task_type'] == df['primary_skill']).astype(int)
        
        # Feature 2: Écart entre le niveau requis et la maîtrise de l'utilisateur
        df['experience_gap'] = df['required_experience_level'] - df['primary_skill_mastery_score']
        
        # Feature 3: Ratio complexité / maîtrise
        df['complexity_to_mastery_ratio'] = df['task_complexity'] / (df['primary_skill_mastery_score'] + 1)
        
        # Feature 4: Présence d'une compétence secondaire
        df['has_secondary_skill'] = df['secondary_skill'].notna().astype(int)
        
        # Feature 5: Ratio temps estimé / heures disponibles par semaine
        df['workload_ratio'] = df['estimated_time_hours'] / (df['weekly_sprint_available_hours'] + 1)
        
        # Feature 6: Score composite d'expérience
        df['experience_score'] = (
            df['primary_skill_mastery_score'] * 0.6 + 
            df['work_commitment_score'] * 0.4
        )
        
        # Feature 7: Complexité ajustée par priorité
        df['weighted_complexity'] = df['task_complexity'] * (df['task_priority'] / 3)
        
        print("   ✓ Features créées:")
        print("      - skill_match")
        print("      - experience_gap")
        print("      - complexity_to_mastery_ratio")
        print("      - has_secondary_skill")
        print("      - workload_ratio")
        print("      - experience_score")
        print("      - weighted_complexity\n")
        
        return df
    
    def prepare_features(self, df):
        """
        Prépare les features pour l'entraînement
        
        Args:
            df (pd.DataFrame): Dataset avec features
            
        Returns:
            tuple: (X, y) features et target
        """
        print("🎯 Préparation des features...")
        
        # Encoder la variable catégorielle task_type
        if 'task_type' not in self.label_encoders:
            self.label_encoders['task_type'] = LabelEncoder()
            df['task_type_encoded'] = self.label_encoders['task_type'].fit_transform(df['task_type'])
        else:
            df['task_type_encoded'] = self.label_encoders['task_type'].transform(df['task_type'])
        
        # Sélectionner les features finales
        self.feature_names = [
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
        
        X = df[self.feature_names].copy()
        y = df['is_late'].copy()
        
        # Gérer les valeurs manquantes
        X.fillna(0, inplace=True)
        
        print(f"   ✓ {len(self.feature_names)} features sélectionnées")
        print(f"   ✓ Distribution de la target: {y.value_counts().to_dict()}\n")
        
        return X, y
    
    def train_and_evaluate(self, X, y):
        """
        Entraîne plusieurs modèles et sélectionne le meilleur
        
        Args:
            X (pd.DataFrame): Features
            y (pd.Series): Target
            
        Returns:
            dict: Résultats de tous les modèles
        """
        print("🚀 Entraînement des modèles...\n")
        
        # Split des données
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42, stratify=y
        )
        
        print(f"📊 Split des données:")
        print(f"   - Train: {len(X_train)} samples")
        print(f"   - Test: {len(X_test)} samples\n")
        
        # Normaliser les features
        X_train_scaled = self.scaler.fit_transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)
        
        results = {}
        
        # ========== MODÈLE 1: Random Forest ==========
        print("🌲 1. Random Forest Classifier")
        
        rf_params = {
            'n_estimators': [100, 200, 300],
            'max_depth': [10, 20, 30, None],
            'min_samples_split': [2, 5, 10],
            'min_samples_leaf': [1, 2, 4],
            'class_weight': ['balanced', None]
        }
        
        rf_model = RandomForestClassifier(random_state=42)
        rf_grid = GridSearchCV(
            rf_model, 
            rf_params, 
            cv=5, 
            scoring='f1',
            n_jobs=-1,
            verbose=0
        )
        rf_grid.fit(X_train, y_train)
        
        rf_best = rf_grid.best_estimator_
        rf_pred = rf_best.predict(X_test)
        rf_pred_proba = rf_best.predict_proba(X_test)[:, 1]
        
        results['Random Forest'] = {
            'model': rf_best,
            'predictions': rf_pred,
            'predictions_proba': rf_pred_proba,
            'accuracy': accuracy_score(y_test, rf_pred),
            'precision': precision_score(y_test, rf_pred),
            'recall': recall_score(y_test, rf_pred),
            'f1': f1_score(y_test, rf_pred),
            'roc_auc': roc_auc_score(y_test, rf_pred_proba),
            'best_params': rf_grid.best_params_
        }
        
        print(f"   ✓ Meilleurs paramètres: {rf_grid.best_params_}")
        print(f"   ✓ F1-Score: {results['Random Forest']['f1']:.4f}")
        print(f"   ✓ ROC-AUC: {results['Random Forest']['roc_auc']:.4f}\n")
        
        # ========== MODÈLE 2: Gradient Boosting ==========
        print("⚡ 2. Gradient Boosting Classifier")
        
        gb_params = {
            'n_estimators': [100, 200],
            'learning_rate': [0.01, 0.05, 0.1],
            'max_depth': [3, 5, 7],
            'subsample': [0.8, 1.0]
        }
        
        gb_model = GradientBoostingClassifier(random_state=42)
        gb_grid = GridSearchCV(
            gb_model,
            gb_params,
            cv=5,
            scoring='f1',
            n_jobs=-1,
            verbose=0
        )
        gb_grid.fit(X_train, y_train)
        
        gb_best = gb_grid.best_estimator_
        gb_pred = gb_best.predict(X_test)
        gb_pred_proba = gb_best.predict_proba(X_test)[:, 1]
        
        results['Gradient Boosting'] = {
            'model': gb_best,
            'predictions': gb_pred,
            'predictions_proba': gb_pred_proba,
            'accuracy': accuracy_score(y_test, gb_pred),
            'precision': precision_score(y_test, gb_pred),
            'recall': recall_score(y_test, gb_pred),
            'f1': f1_score(y_test, gb_pred),
            'roc_auc': roc_auc_score(y_test, gb_pred_proba),
            'best_params': gb_grid.best_params_
        }
        
        print(f"   ✓ Meilleurs paramètres: {gb_grid.best_params_}")
        print(f"   ✓ F1-Score: {results['Gradient Boosting']['f1']:.4f}")
        print(f"   ✓ ROC-AUC: {results['Gradient Boosting']['roc_auc']:.4f}\n")
        
        # ========== MODÈLE 3: Logistic Regression ==========
        print("📈 3. Logistic Regression (Baseline)")
        
        lr_params = {
            'C': [0.001, 0.01, 0.1, 1, 10],
            'penalty': ['l1', 'l2'],
            'solver': ['liblinear'],
            'class_weight': ['balanced', None]
        }
        
        lr_model = LogisticRegression(random_state=42, max_iter=1000)
        lr_grid = GridSearchCV(
            lr_model,
            lr_params,
            cv=5,
            scoring='f1',
            n_jobs=-1,
            verbose=0
        )
        lr_grid.fit(X_train_scaled, y_train)
        
        lr_best = lr_grid.best_estimator_
        lr_pred = lr_best.predict(X_test_scaled)
        lr_pred_proba = lr_best.predict_proba(X_test_scaled)[:, 1]
        
        results['Logistic Regression'] = {
            'model': lr_best,
            'predictions': lr_pred,
            'predictions_proba': lr_pred_proba,
            'accuracy': accuracy_score(y_test, lr_pred),
            'precision': precision_score(y_test, lr_pred),
            'recall': recall_score(y_test, lr_pred),
            'f1': f1_score(y_test, lr_pred),
            'roc_auc': roc_auc_score(y_test, lr_pred_proba),
            'best_params': lr_grid.best_params_
        }
        
        print(f"   ✓ Meilleurs paramètres: {lr_grid.best_params_}")
        print(f"   ✓ F1-Score: {results['Logistic Regression']['f1']:.4f}")
        print(f"   ✓ ROC-AUC: {results['Logistic Regression']['roc_auc']:.4f}\n")
        
        # Stocker les données de test pour l'évaluation finale
        self.X_test = X_test
        self.y_test = y_test
        
        return results
    
    def select_best_model(self, results):
        """
        Sélectionne le meilleur modèle basé sur le F1-score
        
        Args:
            results (dict): Résultats de tous les modèles
            
        Returns:
            tuple: (nom_du_meilleur_modèle, meilleur_modèle)
        """
        print("🏆 Sélection du meilleur modèle...\n")
        
        # Comparer les modèles
        comparison = pd.DataFrame({
            'Model': list(results.keys()),
            'Accuracy': [results[m]['accuracy'] for m in results.keys()],
            'Precision': [results[m]['precision'] for m in results.keys()],
            'Recall': [results[m]['recall'] for m in results.keys()],
            'F1-Score': [results[m]['f1'] for m in results.keys()],
            'ROC-AUC': [results[m]['roc_auc'] for m in results.keys()]
        })
        
        print(comparison.to_string(index=False))
        print()
        
        # Sélectionner le meilleur basé sur le F1-score
        best_model_name = max(results.keys(), key=lambda k: results[k]['f1'])
        best_model = results[best_model_name]['model']
        
        print(f"✅ Meilleur modèle: {best_model_name}")
        print(f"   - F1-Score: {results[best_model_name]['f1']:.4f}")
        print(f"   - Accuracy: {results[best_model_name]['accuracy']:.4f}")
        print(f"   - ROC-AUC: {results[best_model_name]['roc_auc']:.4f}\n")
        
        self.model = best_model
        self.best_model_name = best_model_name
        
        return best_model_name, best_model
    
    def display_detailed_metrics(self, results):
        """
        Affiche les métriques détaillées du meilleur modèle
        
        Args:
            results (dict): Résultats de tous les modèles
        """
        print("\n" + "="*70)
        print("📊 RAPPORT DÉTAILLÉ DU MEILLEUR MODÈLE")
        print("="*70 + "\n")
        
        best_result = results[self.best_model_name]
        
        print(f"Modèle: {self.best_model_name}")
        print(f"Paramètres optimisés: {best_result['best_params']}\n")
        
        print("Classification Report:")
        print(classification_report(
            self.y_test, 
            best_result['predictions'],
            target_names=['On Time', 'Late']
        ))
        
        print("\nMatrice de Confusion:")
        cm = confusion_matrix(self.y_test, best_result['predictions'])
        print(cm)
        print(f"   - Vrais Négatifs: {cm[0][0]} (tâches à l'heure correctement prédites)")
        print(f"   - Faux Positifs: {cm[0][1]} (tâches à l'heure prédites en retard)")
        print(f"   - Faux Négatifs: {cm[1][0]} (tâches en retard prédites à l'heure)")
        print(f"   - Vrais Positifs: {cm[1][1]} (tâches en retard correctement prédites)")
        
        # Feature importance (si disponible)
        if hasattr(self.model, 'feature_importances_'):
            print("\n\n🔍 Importance des Features:")
            feature_importance = pd.DataFrame({
                'Feature': self.feature_names,
                'Importance': self.model.feature_importances_
            }).sort_values('Importance', ascending=False)
            
            print(feature_importance.to_string(index=False))
    
    def save_model(self, output_path='./model'):
        """
        Sauvegarde le modèle et les encodeurs
        
        Args:
            output_path (str): Chemin de sauvegarde
        """
        print(f"\n💾 Sauvegarde du modèle dans '{output_path}'...")
        
        import os
        os.makedirs(output_path, exist_ok=True)
        
        # Sauvegarder le modèle
        joblib.dump(self.model, f'{output_path}/smartcollab_model.pkl')
        
        # Sauvegarder le scaler
        joblib.dump(self.scaler, f'{output_path}/scaler.pkl')
        
        # Sauvegarder les label encoders
        joblib.dump(self.label_encoders, f'{output_path}/label_encoders.pkl')
        
        # Sauvegarder les noms de features
        joblib.dump(self.feature_names, f'{output_path}/feature_names.pkl')
        
        # Sauvegarder les métadonnées
        metadata = {
            'model_name': self.best_model_name,
            'training_date': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'feature_names': self.feature_names,
            'n_features': len(self.feature_names)
        }
        joblib.dump(metadata, f'{output_path}/metadata.pkl')
        
        print("   ✓ smartcollab_model.pkl")
        print("   ✓ scaler.pkl")
        print("   ✓ label_encoders.pkl")
        print("   ✓ feature_names.pkl")
        print("   ✓ metadata.pkl")
        print("\n✅ Modèle sauvegardé avec succès!")
    
    def train_pipeline(self):
        """
        Pipeline complet d'entraînement
        """
        print("\n" + "="*70)
        print("🎯 SMARTCOLLAB - ENTRAÎNEMENT DU MODÈLE ML")
        print("="*70 + "\n")
        
        # 1. Charger les données
        df = self.load_data()
        
        # 2. Feature engineering
        df = self.feature_engineering(df)
        
        # 3. Préparer les features
        X, y = self.prepare_features(df)
        
        # 4. Entraîner et évaluer les modèles
        results = self.train_and_evaluate(X, y)
        
        # 5. Sélectionner le meilleur
        self.select_best_model(results)
        
        # 6. Afficher les métriques détaillées
        self.display_detailed_metrics(results)
        
        # 7. Sauvegarder le modèle
        self.save_model()
        
        print("\n" + "="*70)
        print("✅ ENTRAÎNEMENT TERMINÉ AVEC SUCCÈS!")
        print("="*70 + "\n")


def main():
    """
    Fonction principale
    """
    # Initialiser le trainer
    trainer = SmartCollabMLTrainer(data_path='./')
    
    # Lancer le pipeline d'entraînement
    trainer.train_pipeline()


if __name__ == "__main__":
    main()
