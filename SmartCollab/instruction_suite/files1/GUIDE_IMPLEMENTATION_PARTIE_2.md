# GUIDE IMPLEMENTATION - PARTIE 2
## Schémas, Backend final et Frontend

---

## Fichier 50/115: backend/app/schemas/user_schema.py

**Chemin:** `backend/app/schemas/user_schema.py`

**Prompt pour IA:**
```
Créer un fichier user_schema.py dans le dossier backend/app/schemas.
Ce fichier contient les schémas Marshmallow pour valider les données utilisateur.

Contenu exact à écrire:

"""
Schémas de validation pour les utilisateurs
"""

from marshmallow import Schema, fields, validates, ValidationError
import re

class UserRegistrationSchema(Schema):
    """Schéma pour l'inscription d'un utilisateur"""
    
    full_name = fields.Str(required=True, error_messages={'required': 'Le nom complet est obligatoire'})
    email = fields.Email(required=True, error_messages={'required': 'L\'email est obligatoire'})
    phone_number = fields.Str(required=True)
    password = fields.Str(required=True, load_only=True)
    primary_skill = fields.Str(required=False)
    primary_skill_mastery_score = fields.Float(required=False)
    primary_skill_experience_months = fields.Int(required=False)
    weekly_sprint_available_hours = fields.Int(required=False)
    work_commitment_score = fields.Float(required=False)
    
    @validates('full_name')
    def validate_full_name(self, value):
        if len(value) < 3:
            raise ValidationError('Le nom doit contenir au moins 3 caractères')
    
    @validates('password')
    def validate_password(self, value):
        if len(value) < 8:
            raise ValidationError('Le mot de passe doit contenir au moins 8 caractères')
        
        if not re.search(r'[A-Z]', value):
            raise ValidationError('Le mot de passe doit contenir au moins une majuscule')
        
        if not re.search(r'[0-9]', value):
            raise ValidationError('Le mot de passe doit contenir au moins un chiffre')
    
    @validates('phone_number')
    def validate_phone(self, value):
        if not re.match(r'^\+?[0-9]{8,15}$', value):
            raise ValidationError('Numéro de téléphone invalide')

class UserLoginSchema(Schema):
    """Schéma pour la connexion"""
    
    email = fields.Email(required=True)
    password = fields.Str(required=True, load_only=True)

class UserUpdateSchema(Schema):
    """Schéma pour la mise à jour du profil"""
    
    full_name = fields.Str(required=False)
    phone_number = fields.Str(required=False)
    primary_skill = fields.Str(required=False)
    primary_skill_mastery_score = fields.Float(required=False)
    primary_skill_experience_months = fields.Int(required=False)
    secondary_skill = fields.Str(required=False)
    weekly_sprint_available_hours = fields.Int(required=False)
    work_commitment_score = fields.Float(required=False)

Explications:
- Schema: classe de base Marshmallow
- fields.Str, fields.Email, etc.: types de champs
- required=True: champ obligatoire
- load_only=True: champ non retourné dans la réponse (mot de passe)
- @validates: décorateur pour validation personnalisée
- ValidationError: exception levée si validation échoue
```

---

## Fichier 51/115: backend/app/schemas/project_schema.py

**Chemin:** `backend/app/schemas/project_schema.py`

**Prompt pour IA:**
```
Créer un fichier project_schema.py dans le dossier backend/app/schemas.
Ce fichier contient les schémas de validation pour les projets.

Contenu exact à écrire:

"""
Schémas de validation pour les projets
"""

from marshmallow import Schema, fields, validates, ValidationError
from datetime import datetime

class ProjectCreateSchema(Schema):
    """Schéma pour la création d'un projet"""
    
    project_name = fields.Str(required=True, error_messages={'required': 'Le nom du projet est obligatoire'})
    project_start_date = fields.Date(required=True, format='%Y-%m-%d')
    client_deadline = fields.Date(required=True, format='%Y-%m-%d')
    
    @validates('project_name')
    def validate_project_name(self, value):
        if len(value) < 3:
            raise ValidationError('Le nom du projet doit contenir au moins 3 caractères')
        if len(value) > 255:
            raise ValidationError('Le nom du projet ne peut pas dépasser 255 caractères')
    
    @validates('client_deadline')
    def validate_deadline(self, value):
        if value < datetime.now().date():
            raise ValidationError('La deadline doit être dans le futur')

class ProjectUpdateSchema(Schema):
    """Schéma pour la mise à jour d'un projet"""
    
    project_name = fields.Str(required=False)
    client_deadline = fields.Date(required=False, format='%Y-%m-%d')
    actual_project_end_date = fields.Date(required=False, format='%Y-%m-%d', allow_none=True)

Explications:
- fields.Date: type pour les dates
- format='%Y-%m-%d': format attendu (2026-02-12)
- allow_none=True: accepte None comme valeur
- validate_deadline: vérifie que la date est future
```

---

## Fichier 52/115: backend/app/schemas/sprint_schema.py

**Chemin:** `backend/app/schemas/sprint_schema.py`

**Prompt pour IA:**
```
Créer un fichier sprint_schema.py dans le dossier backend/app/schemas.
Ce fichier contient les schémas de validation pour les sprints.

Contenu exact à écrire:

"""
Schémas de validation pour les sprints
"""

from marshmallow import Schema, fields, validates, ValidationError, validates_schema

class SprintCreateSchema(Schema):
    """Schéma pour la création d'un sprint"""
    
    sprint_name = fields.Str(required=True, error_messages={'required': 'Le nom du sprint est obligatoire'})
    sprint_start_date = fields.Date(required=True, format='%Y-%m-%d')
    sprint_end_date = fields.Date(required=True, format='%Y-%m-%d')
    project_id = fields.Int(required=True)
    
    @validates('sprint_name')
    def validate_sprint_name(self, value):
        if len(value) < 3:
            raise ValidationError('Le nom du sprint doit contenir au moins 3 caractères')
    
    @validates_schema
    def validate_dates(self, data, **kwargs):
        """Validation croisée des dates"""
        start = data.get('sprint_start_date')
        end = data.get('sprint_end_date')
        
        if start and end:
            if end <= start:
                raise ValidationError('La date de fin doit être après la date de début')
            
            # Vérifier la durée (7-14 jours recommandé)
            duration = (end - start).days
            if duration < 7:
                raise ValidationError('Un sprint doit durer au moins 7 jours')
            if duration > 21:
                raise ValidationError('Un sprint ne devrait pas dépasser 21 jours')

class SprintUpdateSchema(Schema):
    """Schéma pour la mise à jour d'un sprint"""
    
    sprint_name = fields.Str(required=False)
    sprint_end_date = fields.Date(required=False, format='%Y-%m-%d')

Explications:
- @validates_schema: validation sur plusieurs champs en même temps
- Vérifie que end_date > start_date
- Vérifie la durée du sprint (7-21 jours)
```

---

## Fichier 53/115: backend/app/schemas/task_schema.py

**Chemin:** `backend/app/schemas/task_schema.py`

**Prompt pour IA:**
```
Créer un fichier task_schema.py dans le dossier backend/app/schemas.
Ce fichier contient les schémas de validation pour les tâches.

Contenu exact à écrire:

"""
Schémas de validation pour les tâches
"""

from marshmallow import Schema, fields, validates, ValidationError
from app.utils.constants import TASK_TYPES, TASK_STATUSES

class TaskCreateSchema(Schema):
    """Schéma pour la création d'une tâche"""
    
    task_name = fields.Str(required=True)
    task_type = fields.Str(required=True)
    task_complexity = fields.Int(required=True)
    required_experience_level = fields.Int(required=True)
    task_priority = fields.Int(required=True)
    estimated_time_hours = fields.Float(required=True)
    task_status = fields.Str(required=False)
    task_stage = fields.Str(required=False)
    user_id = fields.Int(required=True)
    project_id = fields.Int(required=True)
    sprint_id = fields.Int(required=True)
    start_date = fields.Date(required=True, format='%Y-%m-%d')
    deadline = fields.Date(required=False, format='%Y-%m-%d', allow_none=True)
    
    @validates('task_name')
    def validate_task_name(self, value):
        if len(value) < 3:
            raise ValidationError('Le nom de la tâche doit contenir au moins 3 caractères')
    
    @validates('task_type')
    def validate_task_type(self, value):
        if value not in TASK_TYPES:
            raise ValidationError(f'Type de tâche invalide. Valeurs autorisées: {", ".join(TASK_TYPES)}')
    
    @validates('task_complexity')
    def validate_complexity(self, value):
        if not 1 <= value <= 7:
            raise ValidationError('La complexité doit être entre 1 et 7')
    
    @validates('required_experience_level')
    def validate_experience_level(self, value):
        if not 1 <= value <= 10:
            raise ValidationError('Le niveau d\'expérience doit être entre 1 et 10')
    
    @validates('task_priority')
    def validate_priority(self, value):
        if not 1 <= value <= 5:
            raise ValidationError('La priorité doit être entre 1 et 5')
    
    @validates('estimated_time_hours')
    def validate_estimated_time(self, value):
        if value <= 0:
            raise ValidationError('Le temps estimé doit être supérieur à 0')

class TaskUpdateSchema(Schema):
    """Schéma pour la mise à jour d'une tâche"""
    
    task_name = fields.Str(required=False)
    task_status = fields.Str(required=False)
    task_stage = fields.Str(required=False)
    task_priority = fields.Int(required=False)
    estimated_time_hours = fields.Float(required=False)
    actual_time_hours = fields.Float(required=False)
    completion_date = fields.Date(required=False, format='%Y-%m-%d', allow_none=True)
    
    @validates('task_status')
    def validate_status(self, value):
        if value and value not in TASK_STATUSES:
            raise ValidationError(f'Statut invalide. Valeurs autorisées: {", ".join(TASK_STATUSES)}')

Explications:
- Beaucoup de validations car les tâches sont critiques pour le ML
- Vérifie les plages de valeurs (1-7, 1-10, 1-5)
- Vérifie que task_type et task_status sont dans les constantes
```

---

# PHASE 10: BACKEND - POINT D'ENTRÉE

## Fichier 54/115: backend/app/__init__.py (COMPLET)

**Chemin:** `backend/app/__init__.py`

**Prompt pour IA:**
```
REMPLACER le contenu du fichier __init__.py dans backend/app par le code suivant.
Ce fichier contient la factory de l'application Flask (create_app).

Contenu exact à écrire:

"""
Factory de l'application Flask
"""

import os
from flask import Flask
from config import config
from app.extensions import db, jwt, cors, migrate, bcrypt
from app.middleware.error_handler import register_error_handlers
from app.middleware.cors_middleware import configure_cors
from app.services.ml_service import MLService

def create_app(config_name=None):
    """
    Crée et configure l'application Flask
    Args:
        config_name: 'development', 'production', ou 'testing'
    Returns:
        app: instance Flask configurée
    """
    
    # Créer l'instance Flask
    app = Flask(__name__)
    
    # Déterminer la configuration à utiliser
    if config_name is None:
        config_name = os.getenv('FLASK_ENV', 'development')
    
    # Charger la configuration
    app.config.from_object(config[config_name])
    
    # Initialiser les extensions
    db.init_app(app)
    jwt.init_app(app)
    bcrypt.init_app(app)
    migrate.init_app(app, db)
    
    # Configurer CORS
    configure_cors(app)
    
    # Enregistrer les gestionnaires d'erreurs
    register_error_handlers(app)
    
    # Importer et enregistrer les blueprints
    from app.routes import (
        auth_bp,
        user_bp,
        project_bp,
        sprint_bp,
        task_bp,
        ml_bp
    )
    
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(user_bp, url_prefix='/api/users')
    app.register_blueprint(project_bp, url_prefix='/api/projects')
    app.register_blueprint(sprint_bp, url_prefix='/api/sprints')
    app.register_blueprint(task_bp, url_prefix='/api/tasks')
    app.register_blueprint(ml_bp, url_prefix='/api/ml')
    
    # Créer les tables si elles n'existent pas
    with app.app_context():
        db.create_all()
        # Charger le modèle ML au démarrage
        MLService.load_model()
    
    print(f"✅ Application Flask créée en mode: {config_name}")
    
    return app

Explications:
- create_app(): fonction factory qui crée l'app
- config[config_name]: charge la config selon l'environnement
- init_app(): initialise les extensions avec l'app
- register_blueprint(): enregistre les routes
- with app.app_context(): contexte pour les opérations DB
- db.create_all(): crée les tables (si pas déjà créées)
- MLService.load_model(): charge le modèle ML au démarrage
```

---

## Fichier 55/115: backend/run.py

**Chemin:** `backend/run.py`

**Prompt pour IA:**
```
Créer un fichier run.py à la racine du dossier backend.
Ce fichier est le point d'entrée pour lancer l'application Flask.

Contenu exact à écrire:

"""
Point d'entrée de l'application Flask
Usage: python run.py
"""

import os
from app import create_app

# Créer l'application
app = create_app(os.getenv('FLASK_ENV', 'development'))

if __name__ == '__main__':
    # Lancer le serveur de développement
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=app.config.get('DEBUG', True)
    )

Explications:
- create_app(): crée l'app avec la config appropriée
- host='0.0.0.0': écoute sur toutes les interfaces réseau
- port=5000: port d'écoute
- debug=True: mode debug en développement
- Pour lancer: python run.py
```

---

# PHASE 11: MACHINE LEARNING

## Fichier 56/115: ml_training/train_model.py

**⚠️ CE FICHIER EST DÉJÀ FOURNI - NE PAS LE RECRÉER**

**Instructions:**
1. Le fichier train_model.py a déjà été fourni dans les livrables
2. Placer vos 4 fichiers CSV dans le même dossier
3. Exécuter: `python train_model.py`
4. Le modèle sera sauvegardé dans `/ml_training/model/`
5. Copier tout le dossier `/model/` vers `/backend/ml_model/`

---

# PHASE 12: FRONTEND - CONFIGURATION

## Fichier 57/115: frontend/package.json

**Chemin:** `frontend/package.json`

**Instructions AVANT de créer ce fichier:**
```bash
# Se placer à la racine du projet
cd smartcollab

# Créer l'application React
npx create-react-app frontend

# Se placer dans le dossier frontend
cd frontend
```

**Prompt pour IA:**
```
REMPLACER le contenu de package.json dans le dossier frontend par le code suivant.
Ce fichier liste toutes les dépendances React nécessaires.

Contenu exact à écrire:

{
  "name": "smartcollab-frontend",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "@reduxjs/toolkit": "^1.9.5",
    "@testing-library/jest-dom": "^5.16.5",
    "@testing-library/react": "^13.4.0",
    "@testing-library/user-event": "^13.5.0",
    "axios": "^1.4.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-redux": "^8.1.1",
    "react-router-dom": "^6.14.0",
    "react-scripts": "5.0.1",
    "react-toastify": "^9.1.3",
    "recharts": "^2.7.2",
    "web-vitals": "^2.1.4"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  },
  "proxy": "http://localhost:5000"
}

Explications:
- react: bibliothèque React
- react-router-dom: navigation entre pages
- redux/toolkit: gestion d'état centralisé
- axios: requêtes HTTP vers l'API
- react-toastify: notifications toast
- recharts: graphiques et charts
- proxy: redirige les requêtes /api vers le backend
```

**Après avoir modifié package.json, installer les dépendances:**
```bash
npm install
```

---

## Fichier 58/115: frontend/.env

**Chemin:** `frontend/.env`

**Prompt pour IA:**
```
Créer un fichier .env dans le dossier frontend.
Ce fichier contient les variables d'environnement du frontend.

Contenu exact à écrire:

REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_NAME=SmartCollab
REACT_APP_VERSION=1.0.0

Explications:
- REACT_APP_API_URL: URL de l'API backend
- Toutes les variables React doivent commencer par REACT_APP_
- Ces variables sont accessibles via process.env.REACT_APP_API_URL
```

---

# PHASE 13: FRONTEND - SERVICES API

## Fichier 59/115: frontend/src/services/api.js

**Chemin:** `frontend/src/services/api.js`

**Prompt pour IA:**
```
Créer un fichier api.js dans le dossier frontend/src/services.
Ce fichier configure axios pour communiquer avec le backend.

Contenu exact à écrire:

/**
 * Configuration axios pour l'API
 */

import axios from 'axios';

// URL de base de l'API
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Créer une instance axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token JWT à chaque requête
api.interceptors.request.use(
  (config) => {
    // Récupérer le token depuis localStorage
    const token = localStorage.getItem('access_token');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs de réponse
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Si erreur 401 (non authentifié), rediriger vers login
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

export default api;

Explications:
- axios.create(): crée une instance axios configurée
- interceptors.request: exécuté avant chaque requête
- Ajoute automatiquement le header Authorization avec le token
- interceptors.response: exécuté après chaque réponse
- Si 401, déconnecte l'utilisateur et redirige vers login
- localStorage: stockage persistant dans le navigateur
```

---

## Fichier 60/115: frontend/src/services/authService.js

**Chemin:** `frontend/src/services/authService.js`

**Prompt pour IA:**
```
Créer un fichier authService.js dans le dossier frontend/src/services.
Ce fichier gère l'authentification (inscription, connexion, déconnexion).

Contenu exact à écrire:

/**
 * Service d'authentification
 */

import api from './api';

const authService = {
  /**
   * Inscrit un nouvel utilisateur
   * @param {Object} userData - Données de l'utilisateur
   * @returns {Promise}
   */
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Connecte un utilisateur
   * @param {string} email
   * @param {string} password
   * @returns {Promise}
   */
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      
      // Sauvegarder le token et les infos utilisateur
      if (response.data.access_token) {
        localStorage.setItem('access_token', response.data.access_token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Déconnecte l'utilisateur
   */
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  /**
   * Récupère l'utilisateur actuellement connecté
   * @returns {Object|null}
   */
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  /**
   * Vérifie si l'utilisateur est authentifié
   * @returns {boolean}
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
  },

  /**
   * Récupère le token JWT
   * @returns {string|null}
   */
  getToken: () => {
    return localStorage.getItem('access_token');
  }
};

export default authService;

Explications:
- api.post('/auth/login', {...}): requête POST vers /api/auth/login
- localStorage.setItem(): sauvegarde dans le navigateur
- localStorage.getItem(): récupère depuis le navigateur
- JSON.stringify()/JSON.parse(): convertit objet ↔ string
- try/catch: gestion d'erreurs asynchrones
- error.response?.data: opérateur optional chaining (?.)
- !!: convertit en boolean (double négation)
```

Voulez-vous que je continue avec le reste des services API et le frontend?
