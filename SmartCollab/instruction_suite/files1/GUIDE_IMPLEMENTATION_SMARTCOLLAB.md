# 🚀 GUIDE D'IMPLÉMENTATION SMARTCOLLAB
## Ordre de création précis avec prompts détaillés pour IA peu performante

---

## 📋 TABLE DES MATIÈRES

1. [Prérequis](#prérequis)
2. [Phase 1: Base de données (2 fichiers)](#phase-1-base-de-données)
3. [Phase 2: Backend - Configuration (9 fichiers)](#phase-2-backend-configuration)
4. [Phase 3: Backend - Modèles (8 fichiers)](#phase-3-backend-modèles)
5. [Phase 4: Backend - Services (4 fichiers)](#phase-4-backend-services)
6. [Phase 5: Backend - Controllers (6 fichiers)](#phase-5-backend-controllers)
7. [Phase 6: Backend - Routes (7 fichiers)](#phase-6-backend-routes)
8. [Phase 7: Backend - Middleware (4 fichiers)](#phase-7-backend-middleware)
9. [Phase 8: Backend - Utilitaires (4 fichiers)](#phase-8-backend-utilitaires)
10. [Phase 9: Backend - Schémas de validation (5 fichiers)](#phase-9-backend-schémas)
11. [Phase 10: Backend - Point d'entrée (2 fichiers)](#phase-10-backend-point-dentrée)
12. [Phase 11: Machine Learning (1 fichier)](#phase-11-machine-learning)
13. [Phase 12: Frontend - Configuration (2 fichiers)](#phase-12-frontend-configuration)
14. [Phase 13: Frontend - Services API (7 fichiers)](#phase-13-frontend-services-api)
15. [Phase 14: Frontend - Store Redux (6 fichiers)](#phase-14-frontend-store-redux)
16. [Phase 15: Frontend - Utilitaires (4 fichiers)](#phase-15-frontend-utilitaires)
17. [Phase 16: Frontend - Composants communs (8 fichiers)](#phase-16-frontend-composants-communs)
18. [Phase 17: Frontend - Composants d'authentification (3 fichiers)](#phase-17-frontend-composants-auth)
19. [Phase 18: Frontend - Composants de projets (5 fichiers)](#phase-18-frontend-composants-projets)
20. [Phase 19: Frontend - Composants de tâches (7 fichiers)](#phase-19-frontend-composants-tâches)
21. [Phase 20: Frontend - Composants de sprints (4 fichiers)](#phase-20-frontend-composants-sprints)
22. [Phase 21: Frontend - Composants de dashboard (4 fichiers)](#phase-21-frontend-composants-dashboard)
23. [Phase 22: Frontend - Pages (11 fichiers)](#phase-22-frontend-pages)
24. [Phase 23: Frontend - Configuration finale (3 fichiers)](#phase-23-frontend-configuration-finale)

**TOTAL: 115 fichiers à créer**

---

## 🎯 PRÉREQUIS

Avant de commencer, assurez-vous d'avoir:
- ✅ XAMPP installé avec MySQL actif
- ✅ Python 3.8+ installé
- ✅ Node.js 16+ installé
- ✅ Les 4 fichiers CSV (users.csv, projects.csv, sprints.csv, tasks.csv)
- ✅ Un éditeur de code (VS Code recommandé)

---

# PHASE 1: BASE DE DONNÉES

## Fichier 1/115: database_setup.sql

**⚠️ CE FICHIER EST DÉJÀ FOURNI - NE PAS LE CRÉER**

**Instructions:**
1. Ouvrir XAMPP et démarrer MySQL
2. Ouvrir phpMyAdmin (http://localhost/phpmyadmin)
3. Cliquer sur l'onglet "SQL"
4. Copier-coller le contenu de `database_setup.sql`
5. Cliquer sur "Exécuter"
6. Vérifier que la base `smartcollab` est créée

---

## Fichier 2/115: Import des CSV

**⚠️ SUIVRE LE GUIDE_IMPORT_CSV.md FOURNI**

**Ordre obligatoire d'import:**
1. projects.csv (3 lignes)
2. users.csv (50 lignes)
3. sprints.csv (15 lignes)
4. tasks.csv (520 lignes)

---

# PHASE 2: BACKEND - CONFIGURATION

## Fichier 3/115: backend/.env

**Chemin:** `backend/.env`

**Prompt pour IA:**
```
Créer un fichier .env dans le dossier backend avec les variables d'environnement suivantes.
Ce fichier contient les configurations secrètes de l'application.

Contenu exact à écrire:

FLASK_ENV=development
SECRET_KEY=dev-secret-key-change-in-production-2026
JWT_SECRET_KEY=jwt-secret-key-change-in-production-2026
DATABASE_URL=mysql://root:@localhost/smartcollab
CORS_ALLOWED_ORIGINS=http://localhost:3000
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-app-password

Explications:
- FLASK_ENV: mode de l'application (development ou production)
- SECRET_KEY: clé secrète pour Flask
- JWT_SECRET_KEY: clé pour générer les tokens JWT
- DATABASE_URL: connexion à MySQL
- CORS_ALLOWED_ORIGINS: origine autorisée pour les requêtes CORS
- SMTP: configuration pour l'envoi d'emails
```

---

## Fichier 4/115: backend/requirements.txt

**Chemin:** `backend/requirements.txt`

**Prompt pour IA:**
```
Créer un fichier requirements.txt dans le dossier backend qui liste toutes les dépendances Python nécessaires.
Ce fichier sera utilisé avec la commande: pip install -r requirements.txt

Contenu exact à écrire:

Flask==2.3.0
Flask-SQLAlchemy==3.0.0
Flask-JWT-Extended==4.4.4
Flask-CORS==3.0.10
Flask-Migrate==4.0.4
Flask-Bcrypt==1.0.1
marshmallow==3.19.0
PyMySQL==1.0.3
python-dotenv==1.0.0
scikit-learn==1.2.2
joblib==1.2.0
pandas==2.0.0
numpy==1.24.0
gunicorn==20.1.0

Explications:
- Flask: framework web Python
- Flask-SQLAlchemy: ORM pour interagir avec MySQL
- Flask-JWT-Extended: authentification JWT
- Flask-CORS: gestion du CORS pour les requêtes frontend
- Flask-Migrate: migrations de base de données
- Flask-Bcrypt: hashage des mots de passe
- marshmallow: validation des données
- PyMySQL: driver MySQL pour Python
- python-dotenv: lecture des variables d'environnement
- scikit-learn, joblib, pandas, numpy: Machine Learning
- gunicorn: serveur WSGI pour production
```

---

## Fichier 5/115: backend/config/__init__.py

**Chemin:** `backend/config/__init__.py`

**Prompt pour IA:**
```
Créer un fichier __init__.py dans le dossier backend/config.
Ce fichier permet d'importer facilement les configurations.

Contenu exact à écrire:

from .development import DevelopmentConfig
from .production import ProductionConfig
from .testing import TestingConfig

config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig
}

Explications:
- On importe les 3 classes de configuration
- On crée un dictionnaire pour accéder facilement à chaque config
```

---

## Fichier 6/115: backend/config/development.py

**Chemin:** `backend/config/development.py`

**Prompt pour IA:**
```
Créer un fichier development.py dans le dossier backend/config.
Ce fichier contient la configuration pour le mode développement.

Contenu exact à écrire:

import os
from datetime import timedelta

class DevelopmentConfig:
    """Configuration pour l'environnement de développement"""
    
    # Mode debug activé
    DEBUG = True
    TESTING = False
    
    # Base de données MySQL locale
    SQLALCHEMY_DATABASE_URI = os.getenv(
        'DATABASE_URL', 
        'mysql+pymysql://root:@localhost/smartcollab'
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ECHO = True  # Affiche les requêtes SQL dans la console
    
    # Clés secrètes
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-secret-key-2026')
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'jwt-dev-secret-2026')
    
    # Durée de validité du token JWT (24 heures en dev)
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=24)
    
    # CORS
    CORS_ORIGINS = ['http://localhost:3000', 'http://127.0.0.1:3000']
    
    # Upload de fichiers
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16 MB max

Explications:
- DEBUG=True: active le mode debug avec rechargement auto
- SQLALCHEMY_DATABASE_URI: connexion à MySQL local
- JWT_ACCESS_TOKEN_EXPIRES: durée de vie du token (24h en dev)
- CORS_ORIGINS: autorise les requêtes depuis le frontend React
```

---

## Fichier 7/115: backend/config/production.py

**Chemin:** `backend/config/production.py`

**Prompt pour IA:**
```
Créer un fichier production.py dans le dossier backend/config.
Ce fichier contient la configuration pour le mode production (plus sécurisé).

Contenu exact à écrire:

import os
from datetime import timedelta

class ProductionConfig:
    """Configuration pour l'environnement de production"""
    
    # Mode debug désactivé en production
    DEBUG = False
    TESTING = False
    
    # Base de données depuis variable d'environnement
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ECHO = False  # Pas d'affichage des requêtes SQL
    
    # Clés secrètes depuis variables d'environnement (obligatoire)
    SECRET_KEY = os.getenv('SECRET_KEY')
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY')
    
    # Durée de validité du token JWT (12 heures en production)
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=12)
    
    # CORS
    CORS_ORIGINS = os.getenv('CORS_ALLOWED_ORIGINS', '').split(',')
    
    # Sécurité
    SESSION_COOKIE_SECURE = True
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = 'Lax'
    
    # Upload de fichiers
    MAX_CONTENT_LENGTH = 10 * 1024 * 1024  # 10 MB max

Explications:
- DEBUG=False: désactive le mode debug en production
- Les clés secrètes doivent venir de variables d'environnement
- JWT_ACCESS_TOKEN_EXPIRES: 12h en production (plus court)
- SESSION_COOKIE_SECURE: cookies sécurisés (HTTPS uniquement)
```

---

## Fichier 8/115: backend/config/testing.py

**Chemin:** `backend/config/testing.py`

**Prompt pour IA:**
```
Créer un fichier testing.py dans le dossier backend/config.
Ce fichier contient la configuration pour les tests unitaires.

Contenu exact à écrire:

import os
from datetime import timedelta

class TestingConfig:
    """Configuration pour les tests unitaires"""
    
    # Mode test activé
    DEBUG = False
    TESTING = True
    
    # Base de données de test séparée
    SQLALCHEMY_DATABASE_URI = 'mysql+pymysql://root:@localhost/smartcollab_test'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # Clés secrètes pour les tests
    SECRET_KEY = 'test-secret-key'
    JWT_SECRET_KEY = 'test-jwt-secret'
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=1)
    
    # CORS
    CORS_ORIGINS = ['http://localhost:3000']
    
    # Désactive la protection CSRF pour les tests
    WTF_CSRF_ENABLED = False

Explications:
- TESTING=True: active le mode test
- Base de données séparée (smartcollab_test)
- WTF_CSRF_ENABLED=False: facilite les tests
```

---

## Fichier 9/115: backend/app/__init__.py (vide pour l'instant)

**Chemin:** `backend/app/__init__.py`

**Prompt pour IA:**
```
Créer un fichier __init__.py VIDE dans le dossier backend/app.
Ce fichier sera complété plus tard avec la factory de l'application Flask.

Contenu exact à écrire:

# Ce fichier sera complété plus tard
# Il contiendra la fonction create_app()

Explications:
- Pour l'instant, ce fichier est vide
- Il sera rempli à la fin quand tous les autres composants seront prêts
```

---

## Fichier 10/115: backend/app/extensions.py

**Chemin:** `backend/app/extensions.py`

**Prompt pour IA:**
```
Créer un fichier extensions.py dans le dossier backend/app.
Ce fichier initialise toutes les extensions Flask qui seront utilisées dans l'application.

Contenu exact à écrire:

"""
Extensions Flask initialisées ici et utilisées dans create_app()
"""

from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from flask_migrate import Migrate
from flask_bcrypt import Bcrypt

# Initialiser les extensions (sans app pour l'instant)
db = SQLAlchemy()
jwt = JWTManager()
cors = CORS()
migrate = Migrate()
bcrypt = Bcrypt()

Explications:
- db: ORM pour interagir avec MySQL
- jwt: gestion des tokens JWT pour l'authentification
- cors: permet les requêtes depuis le frontend React
- migrate: gestion des migrations de base de données
- bcrypt: hashage sécurisé des mots de passe
- Ces instances seront initialisées avec app dans create_app()
```

---

## Fichier 11/115: backend/app/models/__init__.py

**Chemin:** `backend/app/models/__init__.py`

**Prompt pour IA:**
```
Créer un fichier __init__.py dans le dossier backend/app/models.
Ce fichier permet d'importer facilement tous les modèles.

Contenu exact à écrire:

"""
Import de tous les modèles pour faciliter leur utilisation
"""

from .user import User
from .project import Project
from .sprint import Sprint
from .task import Task
from .project_member import ProjectMember
from .task_comment import TaskComment
from .task_history import TaskHistory
from .ml_prediction import MLPrediction

__all__ = [
    'User',
    'Project',
    'Sprint',
    'Task',
    'ProjectMember',
    'TaskComment',
    'TaskHistory',
    'MLPrediction'
]

Explications:
- On importe tous les modèles
- __all__ définit ce qui est exporté quand on fait "from models import *"
```

---

# PHASE 3: BACKEND - MODÈLES

## Fichier 12/115: backend/app/models/user.py

**Chemin:** `backend/app/models/user.py`

**Prompt pour IA:**
```
Créer un fichier user.py dans le dossier backend/app/models.
Ce fichier définit le modèle User qui représente un utilisateur/développeur dans la base de données.

Contenu exact à écrire:

"""
Modèle User - Représente un utilisateur/développeur
"""

from app.extensions import db
from datetime import datetime

class User(db.Model):
    __tablename__ = 'users'
    
    # Colonnes de la table
    user_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    full_name = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)
    phone_number = db.Column(db.String(20), nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    
    # Compétences
    primary_skill = db.Column(db.String(50), nullable=False)
    primary_skill_mastery_score = db.Column(db.Numeric(3, 1), nullable=False)
    primary_skill_experience_months = db.Column(db.Integer, nullable=False)
    secondary_skill = db.Column(db.String(50), nullable=True)
    secondary_skill_mastery_score = db.Column(db.Numeric(3, 1), nullable=True)
    secondary_skill_experience_months = db.Column(db.Integer, nullable=True)
    
    # Disponibilité
    weekly_sprint_available_hours = db.Column(db.Integer, nullable=False)
    work_commitment_score = db.Column(db.Numeric(3, 1), nullable=False)
    
    # Rôle et statut
    role = db.Column(db.Enum('admin', 'member'), default='member')
    is_active = db.Column(db.Boolean, default=True)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relations
    tasks = db.relationship('Task', backref='assigned_user', lazy=True, cascade='all, delete-orphan')
    project_memberships = db.relationship('ProjectMember', backref='user', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        """Convertit l'objet en dictionnaire (sans le password)"""
        return {
            'user_id': self.user_id,
            'full_name': self.full_name,
            'email': self.email,
            'phone_number': self.phone_number,
            'primary_skill': self.primary_skill,
            'primary_skill_mastery_score': float(self.primary_skill_mastery_score),
            'primary_skill_experience_months': self.primary_skill_experience_months,
            'secondary_skill': self.secondary_skill,
            'secondary_skill_mastery_score': float(self.secondary_skill_mastery_score) if self.secondary_skill_mastery_score else None,
            'secondary_skill_experience_months': self.secondary_skill_experience_months,
            'weekly_sprint_available_hours': self.weekly_sprint_available_hours,
            'work_commitment_score': float(self.work_commitment_score),
            'role': self.role,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
    
    def __repr__(self):
        return f'<User {self.full_name}>'

Explications:
- __tablename__ = 'users': nom de la table MySQL
- db.Column(): définit chaque colonne avec son type et ses contraintes
- primary_key=True: clé primaire
- unique=True: valeur unique dans toute la table
- nullable=False: champ obligatoire
- db.relationship(): définit les relations avec d'autres tables
- to_dict(): méthode pour convertir l'objet en JSON (sans mot de passe)
- __repr__(): représentation de l'objet pour le debug
```

---

## Fichier 13/115: backend/app/models/project.py

**Chemin:** `backend/app/models/project.py`

**Prompt pour IA:**
```
Créer un fichier project.py dans le dossier backend/app/models.
Ce fichier définit le modèle Project qui représente un projet logiciel.

Contenu exact à écrire:

"""
Modèle Project - Représente un projet logiciel
"""

from app.extensions import db
from datetime import datetime

class Project(db.Model):
    __tablename__ = 'projects'
    
    # Colonnes de la table
    project_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    project_name = db.Column(db.String(255), nullable=False, index=True)
    project_start_date = db.Column(db.Date, nullable=False)
    client_deadline = db.Column(db.Date, nullable=False, index=True)
    actual_project_end_date = db.Column(db.Date, nullable=True)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relations
    sprints = db.relationship('Sprint', backref='project', lazy=True, cascade='all, delete-orphan')
    members = db.relationship('ProjectMember', backref='project', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        """Convertit l'objet en dictionnaire"""
        return {
            'project_id': self.project_id,
            'project_name': self.project_name,
            'project_start_date': self.project_start_date.isoformat() if self.project_start_date else None,
            'client_deadline': self.client_deadline.isoformat() if self.client_deadline else None,
            'actual_project_end_date': self.actual_project_end_date.isoformat() if self.actual_project_end_date else None,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
    
    def __repr__(self):
        return f'<Project {self.project_name}>'

Explications:
- db.Date: type de données pour les dates (sans heure)
- db.DateTime: type pour les dates avec heure
- cascade='all, delete-orphan': quand on supprime un projet, ses sprints et membres sont aussi supprimés
- isoformat(): convertit une date en format ISO 8601 (ex: 2026-02-12)
```

---

## Fichier 14/115: backend/app/models/sprint.py

**Chemin:** `backend/app/models/sprint.py`

**Prompt pour IA:**
```
Créer un fichier sprint.py dans le dossier backend/app/models.
Ce fichier définit le modèle Sprint qui représente un sprint Scrum.

Contenu exact à écrire:

"""
Modèle Sprint - Représente un sprint Scrum
"""

from app.extensions import db
from datetime import datetime

class Sprint(db.Model):
    __tablename__ = 'sprints'
    
    # Colonnes de la table
    sprint_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    sprint_name = db.Column(db.String(100), nullable=False)
    sprint_start_date = db.Column(db.Date, nullable=False, index=True)
    sprint_end_date = db.Column(db.Date, nullable=False, index=True)
    project_id = db.Column(db.Integer, db.ForeignKey('projects.project_id', ondelete='CASCADE'), nullable=False, index=True)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relations
    tasks = db.relationship('Task', backref='sprint', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        """Convertit l'objet en dictionnaire"""
        return {
            'sprint_id': self.sprint_id,
            'sprint_name': self.sprint_name,
            'sprint_start_date': self.sprint_start_date.isoformat() if self.sprint_start_date else None,
            'sprint_end_date': self.sprint_end_date.isoformat() if self.sprint_end_date else None,
            'project_id': self.project_id,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
    
    def get_duration_days(self):
        """Calcule la durée du sprint en jours"""
        if self.sprint_start_date and self.sprint_end_date:
            delta = self.sprint_end_date - self.sprint_start_date
            return delta.days
        return 0
    
    def __repr__(self):
        return f'<Sprint {self.sprint_name}>'

Explications:
- db.ForeignKey: clé étrangère vers la table projects
- ondelete='CASCADE': si le projet est supprimé, le sprint aussi
- get_duration_days(): méthode utilitaire pour calculer la durée
```

---

## Fichier 15/115: backend/app/models/task.py

**Chemin:** `backend/app/models/task.py`

**Prompt pour IA:**
```
Créer un fichier task.py dans le dossier backend/app/models.
Ce fichier définit le modèle Task qui représente une tâche (dataset principal pour ML).

Contenu exact à écrire:

"""
Modèle Task - Représente une tâche (user story ou travail technique)
"""

from app.extensions import db
from datetime import datetime

class Task(db.Model):
    __tablename__ = 'tasks'
    
    # Colonnes de la table
    task_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    task_name = db.Column(db.String(255), nullable=False)
    task_type = db.Column(db.String(50), nullable=False)
    task_complexity = db.Column(db.Integer, nullable=False)
    required_experience_level = db.Column(db.Integer, nullable=False)
    task_priority = db.Column(db.Integer, nullable=False)
    estimated_time_hours = db.Column(db.Float, nullable=False)
    task_status = db.Column(db.String(50), default='To Do')
    task_stage = db.Column(db.String(50), default='Backlog')
    
    # Informations sur le développeur assigné (au moment de la création)
    user_experience_on_this_skill = db.Column(db.Integer, nullable=True)
    user_skill_mastery = db.Column(db.Numeric(3, 1), nullable=True)
    user_workload = db.Column(db.Integer, nullable=True)
    
    # Résultat (pour l'apprentissage ML)
    is_late = db.Column(db.Boolean, nullable=True)
    actual_time_hours = db.Column(db.Float, nullable=True)
    
    # Dates
    start_date = db.Column(db.Date, nullable=False)
    deadline = db.Column(db.Date, nullable=True)
    completion_date = db.Column(db.Date, nullable=True)
    
    # Relations
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id', ondelete='SET NULL'), nullable=True, index=True)
    project_id = db.Column(db.Integer, db.ForeignKey('projects.project_id', ondelete='CASCADE'), nullable=False, index=True)
    sprint_id = db.Column(db.Integer, db.ForeignKey('sprints.sprint_id', ondelete='SET NULL'), nullable=True, index=True)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relations
    comments = db.relationship('TaskComment', backref='task', lazy=True, cascade='all, delete-orphan')
    history = db.relationship('TaskHistory', backref='task', lazy=True, cascade='all, delete-orphan')
    predictions = db.relationship('MLPrediction', backref='task', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        """Convertit l'objet en dictionnaire"""
        return {
            'task_id': self.task_id,
            'task_name': self.task_name,
            'task_type': self.task_type,
            'task_complexity': self.task_complexity,
            'required_experience_level': self.required_experience_level,
            'task_priority': self.task_priority,
            'estimated_time_hours': float(self.estimated_time_hours),
            'task_status': self.task_status,
            'task_stage': self.task_stage,
            'user_experience_on_this_skill': self.user_experience_on_this_skill,
            'user_skill_mastery': float(self.user_skill_mastery) if self.user_skill_mastery else None,
            'user_workload': self.user_workload,
            'is_late': self.is_late,
            'actual_time_hours': float(self.actual_time_hours) if self.actual_time_hours else None,
            'start_date': self.start_date.isoformat() if self.start_date else None,
            'deadline': self.deadline.isoformat() if self.deadline else None,
            'completion_date': self.completion_date.isoformat() if self.completion_date else None,
            'user_id': self.user_id,
            'project_id': self.project_id,
            'sprint_id': self.sprint_id,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
    
    def __repr__(self):
        return f'<Task {self.task_name}>'

Explications:
- Ce modèle contient beaucoup de colonnes car c'est le dataset ML
- is_late: indique si la tâche a été terminée en retard (cible du ML)
- ondelete='SET NULL': si l'utilisateur est supprimé, user_id devient NULL
- db.Float: type pour les nombres décimaux
```

---

## Fichier 16/115: backend/app/models/project_member.py

**Chemin:** `backend/app/models/project_member.py`

**Prompt pour IA:**
```
Créer un fichier project_member.py dans le dossier backend/app/models.
Ce fichier définit le modèle ProjectMember qui représente l'appartenance d'un utilisateur à un projet.

Contenu exact à écrire:

"""
Modèle ProjectMember - Table de liaison entre users et projects
"""

from app.extensions import db
from datetime import datetime

class ProjectMember(db.Model):
    __tablename__ = 'project_members'
    
    # Colonnes de la table
    member_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    project_id = db.Column(db.Integer, db.ForeignKey('projects.project_id', ondelete='CASCADE'), nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id', ondelete='CASCADE'), nullable=False, index=True)
    role = db.Column(db.String(50), default='Member')
    joined_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        """Convertit l'objet en dictionnaire"""
        return {
            'member_id': self.member_id,
            'project_id': self.project_id,
            'user_id': self.user_id,
            'role': self.role,
            'joined_at': self.joined_at.isoformat() if self.joined_at else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
    
    def __repr__(self):
        return f'<ProjectMember user_id={self.user_id} project_id={self.project_id}>'

Explications:
- Table de liaison many-to-many entre users et projects
- role: peut être 'Owner', 'Scrum Master', 'Developer', etc.
- joined_at: date à laquelle l'utilisateur a rejoint le projet
```

---

## Fichier 17/115: backend/app/models/task_comment.py

**Chemin:** `backend/app/models/task_comment.py`

**Prompt pour IA:**
```
Créer un fichier task_comment.py dans le dossier backend/app/models.
Ce fichier définit le modèle TaskComment qui représente un commentaire sur une tâche.

Contenu exact à écrire:

"""
Modèle TaskComment - Représente un commentaire sur une tâche
"""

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
        """Convertit l'objet en dictionnaire"""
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

Explications:
- db.Text: type pour du texte long (contrairement à String)
- commenter: relation avec User pour récupérer les infos de l'auteur
```

---

## Fichier 18/115: backend/app/models/task_history.py

**Chemin:** `backend/app/models/task_history.py`

**Prompt pour IA:**
```
Créer un fichier task_history.py dans le dossier backend/app/models.
Ce fichier définit le modèle TaskHistory qui conserve l'historique des modifications.

Contenu exact à écrire:

"""
Modèle TaskHistory - Historique des modifications de tâches
"""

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
        """Convertit l'objet en dictionnaire"""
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

Explications:
- action_type: type de modification (ex: 'status_change', 'assignment_change')
- old_value et new_value: valeurs avant/après modification
- Utile pour tracer qui a fait quoi et quand
```

---

## Fichier 19/115: backend/app/models/ml_prediction.py

**Chemin:** `backend/app/models/ml_prediction.py`

**Prompt pour IA:**
```
Créer un fichier ml_prediction.py dans le dossier backend/app/models.
Ce fichier définit le modèle MLPrediction qui stocke les prédictions du modèle ML.

Contenu exact à écrire:

"""
Modèle MLPrediction - Stocke les prédictions du modèle ML
"""

from app.extensions import db
from datetime import datetime

class MLPrediction(db.Model):
    __tablename__ = 'ml_predictions'
    
    # Colonnes de la table
    prediction_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    task_id = db.Column(db.Integer, db.ForeignKey('tasks.task_id', ondelete='CASCADE'), nullable=False, index=True)
    predicted_is_late = db.Column(db.Boolean, nullable=False)
    confidence_score = db.Column(db.Float, nullable=False)
    model_version = db.Column(db.String(50), nullable=True)
    
    # Timestamp
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        """Convertit l'objet en dictionnaire"""
        return {
            'prediction_id': self.prediction_id,
            'task_id': self.task_id,
            'predicted_is_late': self.predicted_is_late,
            'confidence_score': float(self.confidence_score),
            'model_version': self.model_version,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
    
    def __repr__(self):
        return f'<MLPrediction task_id={self.task_id}>'

Explications:
- predicted_is_late: prédiction du modèle (True = retard prévu)
- confidence_score: probabilité de retard (0.0 à 1.0)
- model_version: version du modèle utilisé pour la prédiction
```

---

# PHASE 4: BACKEND - SERVICES

## Fichier 20/115: backend/app/services/__init__.py

**Chemin:** `backend/app/services/__init__.py`

**Prompt pour IA:**
```
Créer un fichier __init__.py dans le dossier backend/app/services.
Ce fichier est vide, il sert juste à faire de services un package Python.

Contenu exact à écrire:

"""
Services métier de l'application
"""

Explications:
- Fichier vide
- Permet d'importer les services depuis ce package
```

---

## Fichier 21/115: backend/app/services/auth_service.py

**Chemin:** `backend/app/services/auth_service.py`

**Prompt pour IA:**
```
Créer un fichier auth_service.py dans le dossier backend/app/services.
Ce fichier contient la logique métier pour l'authentification (inscription, connexion, hashage de mots de passe).

Contenu exact à écrire:

"""
Service d'authentification - Gère l'inscription et la connexion
"""

from app.extensions import db, bcrypt
from app.models.user import User
from flask import jsonify
from flask_jwt_extended import create_access_token
from datetime import timedelta

class AuthService:
    
    @staticmethod
    def register_user(data):
        """
        Inscrit un nouvel utilisateur
        Args:
            data: dict avec full_name, email, password, phone_number, etc.
        Returns:
            tuple: (message, status_code)
        """
        # Vérifier si l'email existe déjà
        existing_user = User.query.filter_by(email=data['email']).first()
        if existing_user:
            return {'error': 'Cet email est déjà utilisé'}, 400
        
        # Hasher le mot de passe
        hashed_password = bcrypt.generate_password_hash(data['password']).decode('utf-8')
        
        # Créer le nouvel utilisateur
        new_user = User(
            full_name=data['full_name'],
            email=data['email'],
            phone_number=data['phone_number'],
            password_hash=hashed_password,
            primary_skill=data.get('primary_skill', 'Python'),
            primary_skill_mastery_score=data.get('primary_skill_mastery_score', 5.0),
            primary_skill_experience_months=data.get('primary_skill_experience_months', 12),
            weekly_sprint_available_hours=data.get('weekly_sprint_available_hours', 30),
            work_commitment_score=data.get('work_commitment_score', 7.0),
            role=data.get('role', 'member')
        )
        
        # Sauvegarder dans la base de données
        db.session.add(new_user)
        db.session.commit()
        
        return {'message': 'Inscription réussie', 'user_id': new_user.user_id}, 201
    
    @staticmethod
    def login_user(email, password):
        """
        Connecte un utilisateur et génère un token JWT
        Args:
            email: email de l'utilisateur
            password: mot de passe en clair
        Returns:
            tuple: (response, status_code)
        """
        # Chercher l'utilisateur
        user = User.query.filter_by(email=email).first()
        
        if not user:
            return {'error': 'Email ou mot de passe incorrect'}, 401
        
        # Vérifier le mot de passe
        if not bcrypt.check_password_hash(user.password_hash, password):
            return {'error': 'Email ou mot de passe incorrect'}, 401
        
        # Vérifier si le compte est actif
        if not user.is_active:
            return {'error': 'Compte désactivé'}, 403
        
        # Générer un token JWT
        access_token = create_access_token(
            identity=user.user_id,
            expires_delta=timedelta(hours=24)
        )
        
        return {
            'message': 'Connexion réussie',
            'access_token': access_token,
            'user': user.to_dict()
        }, 200
    
    @staticmethod
    def get_user_by_id(user_id):
        """
        Récupère un utilisateur par son ID
        """
        user = User.query.get(user_id)
        if not user:
            return {'error': 'Utilisateur introuvable'}, 404
        return {'user': user.to_dict()}, 200

Explications:
- register_user(): crée un nouveau compte utilisateur
- bcrypt.generate_password_hash(): hash le mot de passe de façon sécurisée
- login_user(): vérifie les identifiants et génère un token JWT
- bcrypt.check_password_hash(): vérifie si le mot de passe est correct
- create_access_token(): génère un token JWT valide 24h
- db.session.add() et db.session.commit(): sauvegardent en BDD
```

---

## Fichier 22/115: backend/app/services/email_service.py

**Chemin:** `backend/app/services/email_service.py`

**Prompt pour IA:**
```
Créer un fichier email_service.py dans le dossier backend/app/services.
Ce fichier contient la logique pour envoyer des emails (notifications).

Contenu exact à écrire:

"""
Service d'envoi d'emails - Notifications par email
"""

import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

class EmailService:
    
    @staticmethod
    def send_email(to_email, subject, body, html_body=None):
        """
        Envoie un email
        Args:
            to_email: destinataire
            subject: sujet de l'email
            body: contenu texte brut
            html_body: contenu HTML (optionnel)
        Returns:
            bool: True si envoyé, False sinon
        """
        try:
            # Récupérer les paramètres SMTP depuis .env
            smtp_server = os.getenv('SMTP_SERVER', 'smtp.gmail.com')
            smtp_port = int(os.getenv('SMTP_PORT', 587))
            smtp_username = os.getenv('SMTP_USERNAME')
            smtp_password = os.getenv('SMTP_PASSWORD')
            
            # Vérifier que les paramètres sont définis
            if not smtp_username or not smtp_password:
                print("Paramètres SMTP non configurés dans .env")
                return False
            
            # Créer le message
            msg = MIMEMultipart('alternative')
            msg['Subject'] = subject
            msg['From'] = smtp_username
            msg['To'] = to_email
            
            # Ajouter le contenu texte
            text_part = MIMEText(body, 'plain')
            msg.attach(text_part)
            
            # Ajouter le contenu HTML si fourni
            if html_body:
                html_part = MIMEText(html_body, 'html')
                msg.attach(html_part)
            
            # Envoyer l'email
            with smtplib.SMTP(smtp_server, smtp_port) as server:
                server.starttls()
                server.login(smtp_username, smtp_password)
                server.send_message(msg)
            
            return True
            
        except Exception as e:
            print(f"Erreur lors de l'envoi de l'email: {str(e)}")
            return False
    
    @staticmethod
    def send_task_assignment_notification(user_email, user_name, task_name):
        """
        Envoie une notification quand une tâche est assignée
        """
        subject = f"Nouvelle tâche assignée: {task_name}"
        body = f"Bonjour {user_name},\n\nUne nouvelle tâche vous a été assignée: {task_name}\n\nConnectez-vous à SmartCollab pour plus de détails."
        html_body = f"""
        <html>
            <body>
                <h2>Nouvelle tâche assignée</h2>
                <p>Bonjour {user_name},</p>
                <p>Une nouvelle tâche vous a été assignée: <strong>{task_name}</strong></p>
                <p>Connectez-vous à SmartCollab pour plus de détails.</p>
            </body>
        </html>
        """
        return EmailService.send_email(user_email, subject, body, html_body)

Explications:
- send_email(): fonction générique pour envoyer un email
- MIMEText et MIMEMultipart: création de messages email
- smtplib: bibliothèque Python pour envoyer des emails
- send_task_assignment_notification(): exemple de notification spécifique
- Note: Nécessite de configurer SMTP_USERNAME et SMTP_PASSWORD dans .env
```

---

## Fichier 23/115: backend/app/services/notification_service.py

**Chemin:** `backend/app/services/notification_service.py`

**Prompt pour IA:**
```
Créer un fichier notification_service.py dans le dossier backend/app/services.
Ce fichier gère les notifications de l'application (peut être étendu pour push notifications, etc.).

Contenu exact à écrire:

"""
Service de notifications - Centralise toutes les notifications
"""

from app.services.email_service import EmailService

class NotificationService:
    
    @staticmethod
    def notify_task_created(task, user):
        """
        Notifie quand une nouvelle tâche est créée et assignée
        Args:
            task: objet Task
            user: objet User assigné
        """
        if user and user.email:
            EmailService.send_task_assignment_notification(
                user_email=user.email,
                user_name=user.full_name,
                task_name=task.task_name
            )
    
    @staticmethod
    def notify_task_status_changed(task, old_status, new_status):
        """
        Notifie quand le statut d'une tâche change
        """
        # Pour l'instant, on log juste
        # Peut être étendu pour envoyer des emails ou notifications push
        print(f"Tâche {task.task_name}: {old_status} -> {new_status}")
    
    @staticmethod
    def notify_sprint_deadline_approaching(sprint, days_left):
        """
        Notifie quand la deadline d'un sprint approche
        """
        # À implémenter selon les besoins
        print(f"Sprint {sprint.sprint_name}: {days_left} jours restants")
    
    @staticmethod
    def notify_ml_high_risk_detected(task, risk_score):
        """
        Notifie quand le ML détecte un risque élevé de retard
        """
        if risk_score > 0.7:  # Risque > 70%
            print(f"ALERTE: Tâche {task.task_name} a {risk_score*100}% de risque de retard")

Explications:
- Service centralisé pour toutes les notifications
- Peut utiliser EmailService, push notifications, webhooks, etc.
- notify_task_created(): notifie l'assignation d'une tâche
- notify_ml_high_risk_detected(): alerte quand risque ML élevé
- Pour l'instant, certaines fonctions font juste des print()
```

---

## Fichier 24/115: backend/app/services/ml_service.py

**Chemin:** `backend/app/services/ml_service.py`

**Prompt pour IA:**
```
Créer un fichier ml_service.py dans le dossier backend/app/services.
Ce fichier charge le modèle ML et fait des prédictions sur les tâches.

Contenu exact à écrire:

"""
Service ML - Charge le modèle et fait des prédictions
"""

import os
import joblib
import pandas as pd
from app.models.ml_prediction import MLPrediction
from app.extensions import db

class MLService:
    
    # Chemin vers les fichiers du modèle
    MODEL_DIR = os.path.join(os.path.dirname(__file__), '..', '..', 'ml_model')
    MODEL_PATH = os.path.join(MODEL_DIR, 'smartcollab_model.pkl')
    SCALER_PATH = os.path.join(MODEL_DIR, 'scaler.pkl')
    
    model = None
    scaler = None
    
    @classmethod
    def load_model(cls):
        """Charge le modèle ML depuis le disque"""
        try:
            if os.path.exists(cls.MODEL_PATH):
                cls.model = joblib.load(cls.MODEL_PATH)
                print("✅ Modèle ML chargé avec succès")
            else:
                print(f"❌ Modèle introuvable: {cls.MODEL_PATH}")
            
            if os.path.exists(cls.SCALER_PATH):
                cls.scaler = joblib.load(cls.SCALER_PATH)
                print("✅ Scaler chargé avec succès")
            else:
                print(f"⚠️ Scaler introuvable: {cls.SCALER_PATH}")
        except Exception as e:
            print(f"Erreur lors du chargement du modèle: {str(e)}")
    
    @classmethod
    def predict_task_risk(cls, task_data):
        """
        Prédit le risque de retard pour une tâche
        Args:
            task_data: dict avec les features de la tâche
        Returns:
            dict: {'predicted_is_late': bool, 'confidence_score': float}
        """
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
            # Créer un DataFrame avec les features
            features = [
                task_data.get('task_complexity', 3),
                task_data.get('required_experience_level', 5),
                task_data.get('task_priority', 3),
                task_data.get('estimated_time_hours', 8.0),
                task_data.get('user_experience_on_this_skill', 24),
                task_data.get('user_skill_mastery', 7.0),
                task_data.get('user_workload', 30)
            ]
            
            feature_names = [
                'task_complexity',
                'required_experience_level',
                'task_priority',
                'estimated_time_hours',
                'user_experience_on_this_skill',
                'user_skill_mastery',
                'user_workload'
            ]
            
            df = pd.DataFrame([features], columns=feature_names)
            
            # Normaliser si scaler disponible
            if cls.scaler is not None:
                df_scaled = cls.scaler.transform(df)
            else:
                df_scaled = df.values
            
            # Faire la prédiction
            prediction = cls.model.predict(df_scaled)[0]
            confidence = cls.model.predict_proba(df_scaled)[0]
            
            return {
                'predicted_is_late': bool(prediction),
                'confidence_score': float(confidence[1] if prediction else confidence[0])
            }
            
        except Exception as e:
            print(f"Erreur lors de la prédiction: {str(e)}")
            return {
                'predicted_is_late': False,
                'confidence_score': 0.5,
                'error': str(e)
            }
    
    @classmethod
    def save_prediction(cls, task_id, prediction_result):
        """
        Sauvegarde la prédiction dans la base de données
        """
        try:
            new_prediction = MLPrediction(
                task_id=task_id,
                predicted_is_late=prediction_result['predicted_is_late'],
                confidence_score=prediction_result['confidence_score'],
                model_version='1.0'
            )
            db.session.add(new_prediction)
            db.session.commit()
            return True
        except Exception as e:
            print(f"Erreur sauvegarde prédiction: {str(e)}")
            return False

Explications:
- load_model(): charge le modèle .pkl sauvegardé
- predict_task_risk(): fait une prédiction pour une nouvelle tâche
- joblib.load(): charge le modèle depuis un fichier
- predict_proba(): retourne la probabilité (confidence)
- save_prediction(): sauvegarde le résultat en BDD
- Note: Le modèle doit être dans backend/ml_model/
```

---

# PHASE 5: BACKEND - CONTROLLERS

## Fichier 25/115: backend/app/controllers/__init__.py

**Chemin:** `backend/app/controllers/__init__.py`

**Prompt pour IA:**
```
Créer un fichier __init__.py vide dans le dossier backend/app/controllers.

Contenu exact à écrire:

"""
Controllers de l'application
"""

Explications:
- Fichier vide
- Fait de controllers un package Python
```

---

## Fichier 26/115: backend/app/controllers/auth_controller.py

**Chemin:** `backend/app/controllers/auth_controller.py`

**Prompt pour IA:**
```
Créer un fichier auth_controller.py dans le dossier backend/app/controllers.
Ce fichier contient les fonctions de contrôle pour l'authentification (appelées par les routes).

Contenu exact à écrire:

"""
Controller d'authentification - Gère les requêtes d'inscription et connexion
"""

from flask import request, jsonify
from app.services.auth_service import AuthService

class AuthController:
    
    @staticmethod
    def register():
        """
        POST /api/auth/register
        Inscrit un nouvel utilisateur
        """
        try:
            data = request.get_json()
            
            # Vérifier que les champs obligatoires sont présents
            required_fields = ['full_name', 'email', 'password', 'phone_number']
            for field in required_fields:
                if field not in data:
                    return jsonify({'error': f'Champ obligatoire manquant: {field}'}), 400
            
            # Appeler le service
            result, status_code = AuthService.register_user(data)
            return jsonify(result), status_code
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    def login():
        """
        POST /api/auth/login
        Connecte un utilisateur et retourne un token JWT
        """
        try:
            data = request.get_json()
            
            # Vérifier que email et password sont présents
            if 'email' not in data or 'password' not in data:
                return jsonify({'error': 'Email et mot de passe requis'}), 400
            
            # Appeler le service
            result, status_code = AuthService.login_user(data['email'], data['password'])
            return jsonify(result), status_code
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    def logout():
        """
        POST /api/auth/logout
        Déconnecte l'utilisateur (côté client surtout)
        """
        # JWT est stateless, la déconnexion se fait côté client en supprimant le token
        return jsonify({'message': 'Déconnexion réussie'}), 200

Explications:
- register(): récupère les données du formulaire d'inscription
- request.get_json(): récupère les données JSON de la requête
- Vérifie que les champs obligatoires sont présents
- Appelle AuthService pour faire le travail
- jsonify(): convertit un dict Python en JSON
- Retourne une réponse JSON avec le code HTTP approprié
```

---

## Fichier 27/115: backend/app/controllers/user_controller.py

**Chemin:** `backend/app/controllers/user_controller.py`

**Prompt pour IA:**
```
Créer un fichier user_controller.py dans le dossier backend/app/controllers.
Ce fichier gère les opérations sur les utilisateurs (profil, liste, etc.).

Contenu exact à écrire:

"""
Controller utilisateurs - Gère les opérations CRUD sur les users
"""

from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.user import User
from app.extensions import db, bcrypt

class UserController:
    
    @staticmethod
    @jwt_required()
    def get_current_user():
        """
        GET /api/users/me
        Récupère le profil de l'utilisateur connecté
        """
        try:
            current_user_id = get_jwt_identity()
            user = User.query.get(current_user_id)
            
            if not user:
                return jsonify({'error': 'Utilisateur introuvable'}), 404
            
            return jsonify({'user': user.to_dict()}), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def update_profile():
        """
        PUT /api/users/me
        Met à jour le profil de l'utilisateur connecté
        """
        try:
            current_user_id = get_jwt_identity()
            user = User.query.get(current_user_id)
            
            if not user:
                return jsonify({'error': 'Utilisateur introuvable'}), 404
            
            data = request.get_json()
            
            # Mettre à jour les champs autorisés
            updatable_fields = [
                'full_name', 'phone_number', 'primary_skill',
                'primary_skill_mastery_score', 'primary_skill_experience_months',
                'secondary_skill', 'secondary_skill_mastery_score',
                'secondary_skill_experience_months', 'weekly_sprint_available_hours',
                'work_commitment_score'
            ]
            
            for field in updatable_fields:
                if field in data:
                    setattr(user, field, data[field])
            
            db.session.commit()
            
            return jsonify({
                'message': 'Profil mis à jour avec succès',
                'user': user.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_all_users():
        """
        GET /api/users
        Récupère la liste de tous les utilisateurs
        """
        try:
            users = User.query.filter_by(is_active=True).all()
            users_list = [user.to_dict() for user in users]
            
            return jsonify({
                'users': users_list,
                'total': len(users_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_user_by_id(user_id):
        """
        GET /api/users/<user_id>
        Récupère un utilisateur par son ID
        """
        try:
            user = User.query.get(user_id)
            
            if not user:
                return jsonify({'error': 'Utilisateur introuvable'}), 404
            
            return jsonify({'user': user.to_dict()}), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500

Explications:
- @jwt_required(): décorateur qui exige un token JWT valide
- get_jwt_identity(): récupère l'ID de l'utilisateur depuis le token
- setattr(): définit dynamiquement un attribut d'un objet
- db.session.commit(): sauvegarde les modifications en BDD
- db.session.rollback(): annule les modifications en cas d'erreur
```

---

## Fichier 28/115: backend/app/controllers/project_controller.py

**Chemin:** `backend/app/controllers/project_controller.py`

**Prompt pour IA:**
```
Créer un fichier project_controller.py dans le dossier backend/app/controllers.
Ce fichier gère les opérations CRUD sur les projets.

Contenu exact à écrire:

"""
Controller projets - Gère les opérations CRUD sur les projets
"""

from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.project import Project
from app.models.project_member import ProjectMember
from app.extensions import db
from datetime import datetime

class ProjectController:
    
    @staticmethod
    @jwt_required()
    def create_project():
        """
        POST /api/projects
        Crée un nouveau projet
        """
        try:
            current_user_id = get_jwt_identity()
            data = request.get_json()
            
            # Vérifier les champs obligatoires
            required_fields = ['project_name', 'project_start_date', 'client_deadline']
            for field in required_fields:
                if field not in data:
                    return jsonify({'error': f'Champ obligatoire manquant: {field}'}), 400
            
            # Convertir les dates
            start_date = datetime.strptime(data['project_start_date'], '%Y-%m-%d').date()
            deadline = datetime.strptime(data['client_deadline'], '%Y-%m-%d').date()
            
            # Créer le projet
            new_project = Project(
                project_name=data['project_name'],
                project_start_date=start_date,
                client_deadline=deadline
            )
            
            db.session.add(new_project)
            db.session.flush()  # Pour obtenir l'ID du projet
            
            # Ajouter le créateur comme Owner du projet
            project_member = ProjectMember(
                project_id=new_project.project_id,
                user_id=current_user_id,
                role='Owner'
            )
            db.session.add(project_member)
            db.session.commit()
            
            return jsonify({
                'message': 'Projet créé avec succès',
                'project': new_project.to_dict()
            }), 201
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_all_projects():
        """
        GET /api/projects
        Récupère tous les projets de l'utilisateur
        """
        try:
            current_user_id = get_jwt_identity()
            
            # Récupérer les projets dont l'utilisateur est membre
            memberships = ProjectMember.query.filter_by(user_id=current_user_id).all()
            project_ids = [m.project_id for m in memberships]
            
            projects = Project.query.filter(Project.project_id.in_(project_ids)).all()
            projects_list = [p.to_dict() for p in projects]
            
            return jsonify({
                'projects': projects_list,
                'total': len(projects_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_project_by_id(project_id):
        """
        GET /api/projects/<project_id>
        Récupère un projet par son ID
        """
        try:
            current_user_id = get_jwt_identity()
            
            # Vérifier que l'utilisateur est membre du projet
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Vous n\'avez pas accès à ce projet'}), 403
            
            project = Project.query.get(project_id)
            
            if not project:
                return jsonify({'error': 'Projet introuvable'}), 404
            
            return jsonify({'project': project.to_dict()}), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def update_project(project_id):
        """
        PUT /api/projects/<project_id>
        Met à jour un projet
        """
        try:
            current_user_id = get_jwt_identity()
            
            # Vérifier que l'utilisateur est Owner
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id,
                role='Owner'
            ).first()
            
            if not membership:
                return jsonify({'error': 'Seul l\'owner peut modifier le projet'}), 403
            
            project = Project.query.get(project_id)
            
            if not project:
                return jsonify({'error': 'Projet introuvable'}), 404
            
            data = request.get_json()
            
            # Mettre à jour les champs
            if 'project_name' in data:
                project.project_name = data['project_name']
            if 'client_deadline' in data:
                project.client_deadline = datetime.strptime(data['client_deadline'], '%Y-%m-%d').date()
            if 'actual_project_end_date' in data:
                project.actual_project_end_date = datetime.strptime(data['actual_project_end_date'], '%Y-%m-%d').date()
            
            db.session.commit()
            
            return jsonify({
                'message': 'Projet mis à jour avec succès',
                'project': project.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def delete_project(project_id):
        """
        DELETE /api/projects/<project_id>
        Supprime un projet
        """
        try:
            current_user_id = get_jwt_identity()
            
            # Vérifier que l'utilisateur est Owner
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id,
                role='Owner'
            ).first()
            
            if not membership:
                return jsonify({'error': 'Seul l\'owner peut supprimer le projet'}), 403
            
            project = Project.query.get(project_id)
            
            if not project:
                return jsonify({'error': 'Projet introuvable'}), 404
            
            db.session.delete(project)
            db.session.commit()
            
            return jsonify({'message': 'Projet supprimé avec succès'}), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500

Explications:
- create_project(): crée un projet et ajoute l'utilisateur comme Owner
- db.session.flush(): obtient l'ID sans commiter
- datetime.strptime(): convertit une string en date
- filter_by(): filtre SQL
- in_(): opérateur SQL IN pour plusieurs valeurs
```

---

## Fichier 29/115: backend/app/controllers/sprint_controller.py

**Chemin:** `backend/app/controllers/sprint_controller.py`

**Prompt pour IA:**
```
Créer un fichier sprint_controller.py dans le dossier backend/app/controllers.
Ce fichier gère les opérations CRUD sur les sprints.

Contenu exact à écrire:

"""
Controller sprints - Gère les opérations CRUD sur les sprints
"""

from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.sprint import Sprint
from app.models.project_member import ProjectMember
from app.extensions import db
from datetime import datetime

class SprintController:
    
    @staticmethod
    @jwt_required()
    def create_sprint():
        """
        POST /api/sprints
        Crée un nouveau sprint
        """
        try:
            current_user_id = get_jwt_identity()
            data = request.get_json()
            
            # Vérifier les champs obligatoires
            required_fields = ['sprint_name', 'sprint_start_date', 'sprint_end_date', 'project_id']
            for field in required_fields:
                if field not in data:
                    return jsonify({'error': f'Champ obligatoire manquant: {field}'}), 400
            
            # Vérifier que l'utilisateur est membre du projet
            membership = ProjectMember.query.filter_by(
                project_id=data['project_id'],
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Vous devez être membre du projet'}), 403
            
            # Convertir les dates
            start_date = datetime.strptime(data['sprint_start_date'], '%Y-%m-%d').date()
            end_date = datetime.strptime(data['sprint_end_date'], '%Y-%m-%d').date()
            
            # Vérifier que end_date > start_date
            if end_date <= start_date:
                return jsonify({'error': 'La date de fin doit être après la date de début'}), 400
            
            # Créer le sprint
            new_sprint = Sprint(
                sprint_name=data['sprint_name'],
                sprint_start_date=start_date,
                sprint_end_date=end_date,
                project_id=data['project_id']
            )
            
            db.session.add(new_sprint)
            db.session.commit()
            
            return jsonify({
                'message': 'Sprint créé avec succès',
                'sprint': new_sprint.to_dict()
            }), 201
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_sprints_by_project(project_id):
        """
        GET /api/sprints/project/<project_id>
        Récupère tous les sprints d'un projet
        """
        try:
            current_user_id = get_jwt_identity()
            
            # Vérifier que l'utilisateur est membre du projet
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Vous n\'avez pas accès à ce projet'}), 403
            
            sprints = Sprint.query.filter_by(project_id=project_id).order_by(Sprint.sprint_start_date.desc()).all()
            sprints_list = [s.to_dict() for s in sprints]
            
            return jsonify({
                'sprints': sprints_list,
                'total': len(sprints_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_sprint_by_id(sprint_id):
        """
        GET /api/sprints/<sprint_id>
        Récupère un sprint par son ID
        """
        try:
            current_user_id = get_jwt_identity()
            sprint = Sprint.query.get(sprint_id)
            
            if not sprint:
                return jsonify({'error': 'Sprint introuvable'}), 404
            
            # Vérifier l'accès au projet
            membership = ProjectMember.query.filter_by(
                project_id=sprint.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Vous n\'avez pas accès à ce sprint'}), 403
            
            return jsonify({'sprint': sprint.to_dict()}), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def update_sprint(sprint_id):
        """
        PUT /api/sprints/<sprint_id>
        Met à jour un sprint
        """
        try:
            current_user_id = get_jwt_identity()
            sprint = Sprint.query.get(sprint_id)
            
            if not sprint:
                return jsonify({'error': 'Sprint introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=sprint.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            data = request.get_json()
            
            # Mettre à jour
            if 'sprint_name' in data:
                sprint.sprint_name = data['sprint_name']
            if 'sprint_end_date' in data:
                sprint.sprint_end_date = datetime.strptime(data['sprint_end_date'], '%Y-%m-%d').date()
            
            db.session.commit()
            
            return jsonify({
                'message': 'Sprint mis à jour avec succès',
                'sprint': sprint.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500

Explications:
- Logique similaire à project_controller
- Vérifie toujours que l'utilisateur a accès au projet parent
- order_by(): trie les résultats (ici par date de début décroissante)
```

---

## Fichier 30/115: backend/app/controllers/task_controller.py

**Chemin:** `backend/app/controllers/task_controller.py`

**Prompt pour IA:**
```
Créer un fichier task_controller.py dans le dossier backend/app/controllers.
Ce fichier gère les opérations CRUD sur les tâches (avec intégration ML).

Contenu exact à écrire:

"""
Controller tâches - Gère les opérations CRUD sur les tâches
"""

from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.task import Task
from app.models.user import User
from app.models.project_member import ProjectMember
from app.services.ml_service import MLService
from app.services.notification_service import NotificationService
from app.extensions import db
from datetime import datetime

class TaskController:
    
    @staticmethod
    @jwt_required()
    def create_task():
        """
        POST /api/tasks
        Crée une nouvelle tâche (avec prédiction ML)
        """
        try:
            current_user_id = get_jwt_identity()
            data = request.get_json()
            
            # Vérifier les champs obligatoires
            required_fields = [
                'task_name', 'task_type', 'task_complexity',
                'required_experience_level', 'task_priority',
                'estimated_time_hours', 'user_id', 'project_id',
                'sprint_id', 'start_date'
            ]
            
            for field in required_fields:
                if field not in data:
                    return jsonify({'error': f'Champ obligatoire manquant: {field}'}), 400
            
            # Vérifier l'accès au projet
            membership = ProjectMember.query.filter_by(
                project_id=data['project_id'],
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Vous devez être membre du projet'}), 403
            
            # Récupérer les infos de l'utilisateur assigné
            assigned_user = User.query.get(data['user_id'])
            
            if not assigned_user:
                return jsonify({'error': 'Utilisateur assigné introuvable'}), 404
            
            # Créer la tâche
            new_task = Task(
                task_name=data['task_name'],
                task_type=data['task_type'],
                task_complexity=data['task_complexity'],
                required_experience_level=data['required_experience_level'],
                task_priority=data['task_priority'],
                estimated_time_hours=data['estimated_time_hours'],
                task_status=data.get('task_status', 'To Do'),
                task_stage=data.get('task_stage', 'Backlog'),
                user_id=data['user_id'],
                project_id=data['project_id'],
                sprint_id=data['sprint_id'],
                start_date=datetime.strptime(data['start_date'], '%Y-%m-%d').date(),
                user_experience_on_this_skill=assigned_user.primary_skill_experience_months,
                user_skill_mastery=assigned_user.primary_skill_mastery_score,
                user_workload=assigned_user.weekly_sprint_available_hours
            )
            
            db.session.add(new_task)
            db.session.flush()
            
            # Faire une prédiction ML
            task_data = {
                'task_complexity': new_task.task_complexity,
                'required_experience_level': new_task.required_experience_level,
                'task_priority': new_task.task_priority,
                'estimated_time_hours': new_task.estimated_time_hours,
                'user_experience_on_this_skill': new_task.user_experience_on_this_skill,
                'user_skill_mastery': float(new_task.user_skill_mastery) if new_task.user_skill_mastery else 5.0,
                'user_workload': new_task.user_workload
            }
            
            prediction = MLService.predict_task_risk(task_data)
            MLService.save_prediction(new_task.task_id, prediction)
            
            db.session.commit()
            
            # Envoyer notification
            NotificationService.notify_task_created(new_task, assigned_user)
            
            # Alerte si risque élevé
            if prediction.get('confidence_score', 0) > 0.7:
                NotificationService.notify_ml_high_risk_detected(
                    new_task,
                    prediction['confidence_score']
                )
            
            return jsonify({
                'message': 'Tâche créée avec succès',
                'task': new_task.to_dict(),
                'ml_prediction': prediction
            }), 201
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_tasks_by_project(project_id):
        """
        GET /api/tasks/project/<project_id>
        Récupère toutes les tâches d'un projet
        """
        try:
            current_user_id = get_jwt_identity()
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            tasks = Task.query.filter_by(project_id=project_id).all()
            tasks_list = [t.to_dict() for t in tasks]
            
            return jsonify({
                'tasks': tasks_list,
                'total': len(tasks_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_task_by_id(task_id):
        """
        GET /api/tasks/<task_id>
        Récupère une tâche par son ID
        """
        try:
            current_user_id = get_jwt_identity()
            task = Task.query.get(task_id)
            
            if not task:
                return jsonify({'error': 'Tâche introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=task.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            return jsonify({'task': task.to_dict()}), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def update_task(task_id):
        """
        PUT /api/tasks/<task_id>
        Met à jour une tâche
        """
        try:
            current_user_id = get_jwt_identity()
            task = Task.query.get(task_id)
            
            if not task:
                return jsonify({'error': 'Tâche introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=task.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            data = request.get_json()
            old_status = task.task_status
            
            # Mettre à jour les champs autorisés
            updatable_fields = [
                'task_name', 'task_status', 'task_stage', 'task_priority',
                'estimated_time_hours', 'actual_time_hours', 'completion_date'
            ]
            
            for field in updatable_fields:
                if field in data:
                    if field == 'completion_date' and data[field]:
                        setattr(task, field, datetime.strptime(data[field], '%Y-%m-%d').date())
                    else:
                        setattr(task, field, data[field])
            
            # Si la tâche est terminée, mettre à jour is_late
            if data.get('task_status') == 'Done' and task.completion_date:
                if task.deadline:
                    task.is_late = task.completion_date > task.deadline
            
            db.session.commit()
            
            # Notification si changement de statut
            new_status = task.task_status
            if old_status != new_status:
                NotificationService.notify_task_status_changed(task, old_status, new_status)
            
            return jsonify({
                'message': 'Tâche mise à jour avec succès',
                'task': task.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500

Explications:
- create_task(): crée une tâche ET fait une prédiction ML
- Récupère les infos de l'utilisateur assigné pour le ML
- MLService.predict_task_risk(): appelle le modèle ML
- NotificationService: envoie des notifications
- update_task(): met à jour et calcule is_late si terminée
```

---

## Fichier 31/115: backend/app/controllers/ml_controller.py

**Chemin:** `backend/app/controllers/ml_controller.py`

**Prompt pour IA:**
```
Créer un fichier ml_controller.py dans le dossier backend/app/controllers.
Ce fichier expose l'API ML pour faire des prédictions à la demande.

Contenu exact à écrire:

"""
Controller ML - Gère les requêtes de prédiction ML
"""

from flask import request, jsonify
from flask_jwt_extended import jwt_required
from app.services.ml_service import MLService

class MLController:
    
    @staticmethod
    @jwt_required()
    def predict_task_risk():
        """
        POST /api/ml/predict-risk
        Fait une prédiction de risque pour une tâche
        """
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
        """
        GET /api/ml/model-info
        Retourne les informations sur le modèle ML
        """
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

Explications:
- predict_task_risk(): endpoint pour faire une prédiction standalone
- get_model_info(): retourne des infos sur le modèle
- Utile pour tester le ML indépendamment des tâches
```

---

# PHASE 6: BACKEND - ROUTES

## Fichier 32/115: backend/app/routes/__init__.py

**Chemin:** `backend/app/routes/__init__.py`

**Prompt pour IA:**
```
Créer un fichier __init__.py dans le dossier backend/app/routes.
Ce fichier importe tous les blueprints.

Contenu exact à écrire:

"""
Import de tous les blueprints
"""

from .auth_routes import auth_bp
from .user_routes import user_bp
from .project_routes import project_bp
from .sprint_routes import sprint_bp
from .task_routes import task_bp
from .ml_routes import ml_bp

__all__ = [
    'auth_bp',
    'user_bp',
    'project_bp',
    'sprint_bp',
    'task_bp',
    'ml_bp'
]

Explications:
- Importe tous les blueprints pour faciliter leur enregistrement
```

---

## Fichier 33/115: backend/app/routes/auth_routes.py

**Chemin:** `backend/app/routes/auth_routes.py`

**Prompt pour IA:**
```
Créer un fichier auth_routes.py dans le dossier backend/app/routes.
Ce fichier définit les routes d'authentification (inscription, connexion).

Contenu exact à écrire:

"""
Routes d'authentification
"""

from flask import Blueprint
from app.controllers.auth_controller import AuthController

# Créer le blueprint
auth_bp = Blueprint('auth', __name__)

# Route d'inscription
@auth_bp.route('/register', methods=['POST'])
def register():
    """POST /api/auth/register - Inscription"""
    return AuthController.register()

# Route de connexion
@auth_bp.route('/login', methods=['POST'])
def login():
    """POST /api/auth/login - Connexion"""
    return AuthController.login()

# Route de déconnexion
@auth_bp.route('/logout', methods=['POST'])
def logout():
    """POST /api/auth/logout - Déconnexion"""
    return AuthController.logout()

Explications:
- Blueprint: groupe de routes avec un préfixe commun
- @auth_bp.route(): définit une route HTTP
- methods=['POST']: méthode HTTP acceptée
- Les routes délèguent au controller
```

---

## Fichier 34/115: backend/app/routes/user_routes.py

**Chemin:** `backend/app/routes/user_routes.py`

**Prompt pour IA:**
```
Créer un fichier user_routes.py dans le dossier backend/app/routes.
Ce fichier définit les routes utilisateurs.

Contenu exact à écrire:

"""
Routes utilisateurs
"""

from flask import Blueprint
from app.controllers.user_controller import UserController

# Créer le blueprint
user_bp = Blueprint('users', __name__)

# Profil utilisateur connecté
@user_bp.route('/me', methods=['GET'])
def get_current_user():
    """GET /api/users/me - Profil de l'utilisateur connecté"""
    return UserController.get_current_user()

# Mettre à jour le profil
@user_bp.route('/me', methods=['PUT'])
def update_profile():
    """PUT /api/users/me - Mettre à jour le profil"""
    return UserController.update_profile()

# Liste de tous les utilisateurs
@user_bp.route('', methods=['GET'])
def get_all_users():
    """GET /api/users - Liste des utilisateurs"""
    return UserController.get_all_users()

# Utilisateur par ID
@user_bp.route('/<int:user_id>', methods=['GET'])
def get_user_by_id(user_id):
    """GET /api/users/<user_id> - Utilisateur par ID"""
    return UserController.get_user_by_id(user_id)

Explications:
- <int:user_id>: paramètre de route (entier)
- Plusieurs routes peuvent avoir le même chemin mais des méthodes différentes
```

---

## Fichier 35/115: backend/app/routes/project_routes.py

**Chemin:** `backend/app/routes/project_routes.py`

**Prompt pour IA:**
```
Créer un fichier project_routes.py dans le dossier backend/app/routes.
Ce fichier définit les routes projets (CRUD complet).

Contenu exact à écrire:

"""
Routes projets
"""

from flask import Blueprint
from app.controllers.project_controller import ProjectController

# Créer le blueprint
project_bp = Blueprint('projects', __name__)

# Créer un projet
@project_bp.route('', methods=['POST'])
def create_project():
    """POST /api/projects - Créer un projet"""
    return ProjectController.create_project()

# Liste des projets
@project_bp.route('', methods=['GET'])
def get_all_projects():
    """GET /api/projects - Liste des projets"""
    return ProjectController.get_all_projects()

# Projet par ID
@project_bp.route('/<int:project_id>', methods=['GET'])
def get_project_by_id(project_id):
    """GET /api/projects/<project_id> - Projet par ID"""
    return ProjectController.get_project_by_id(project_id)

# Mettre à jour un projet
@project_bp.route('/<int:project_id>', methods=['PUT'])
def update_project(project_id):
    """PUT /api/projects/<project_id> - Mettre à jour un projet"""
    return ProjectController.update_project(project_id)

# Supprimer un projet
@project_bp.route('/<int:project_id>', methods=['DELETE'])
def delete_project(project_id):
    """DELETE /api/projects/<project_id> - Supprimer un projet"""
    return ProjectController.delete_project(project_id)

Explications:
- CRUD complet: Create, Read, Update, Delete
- methods=['DELETE']: méthode HTTP DELETE
```

---

## Fichier 36/115: backend/app/routes/sprint_routes.py

**Chemin:** `backend/app/routes/sprint_routes.py`

**Prompt pour IA:**
```
Créer un fichier sprint_routes.py dans le dossier backend/app/routes.
Ce fichier définit les routes sprints.

Contenu exact à écrire:

"""
Routes sprints
"""

from flask import Blueprint
from app.controllers.sprint_controller import SprintController

# Créer le blueprint
sprint_bp = Blueprint('sprints', __name__)

# Créer un sprint
@sprint_bp.route('', methods=['POST'])
def create_sprint():
    """POST /api/sprints - Créer un sprint"""
    return SprintController.create_sprint()

# Sprints d'un projet
@sprint_bp.route('/project/<int:project_id>', methods=['GET'])
def get_sprints_by_project(project_id):
    """GET /api/sprints/project/<project_id> - Sprints d'un projet"""
    return SprintController.get_sprints_by_project(project_id)

# Sprint par ID
@sprint_bp.route('/<int:sprint_id>', methods=['GET'])
def get_sprint_by_id(sprint_id):
    """GET /api/sprints/<sprint_id> - Sprint par ID"""
    return SprintController.get_sprint_by_id(sprint_id)

# Mettre à jour un sprint
@sprint_bp.route('/<int:sprint_id>', methods=['PUT'])
def update_sprint(sprint_id):
    """PUT /api/sprints/<sprint_id> - Mettre à jour un sprint"""
    return SprintController.update_sprint(sprint_id)

Explications:
- /project/<project_id>: route imbriquée pour filtrer par projet
```

---

## Fichier 37/115: backend/app/routes/task_routes.py

**Chemin:** `backend/app/routes/task_routes.py`

**Prompt pour IA:**
```
Créer un fichier task_routes.py dans le dossier backend/app/routes.
Ce fichier définit les routes tâches.

Contenu exact à écrire:

"""
Routes tâches
"""

from flask import Blueprint
from app.controllers.task_controller import TaskController

# Créer le blueprint
task_bp = Blueprint('tasks', __name__)

# Créer une tâche
@task_bp.route('', methods=['POST'])
def create_task():
    """POST /api/tasks - Créer une tâche"""
    return TaskController.create_task()

# Tâches d'un projet
@task_bp.route('/project/<int:project_id>', methods=['GET'])
def get_tasks_by_project(project_id):
    """GET /api/tasks/project/<project_id> - Tâches d'un projet"""
    return TaskController.get_tasks_by_project(project_id)

# Tâche par ID
@task_bp.route('/<int:task_id>', methods=['GET'])
def get_task_by_id(task_id):
    """GET /api/tasks/<task_id> - Tâche par ID"""
    return TaskController.get_task_by_id(task_id)

# Mettre à jour une tâche
@task_bp.route('/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    """PUT /api/tasks/<task_id> - Mettre à jour une tâche"""
    return TaskController.update_task(task_id)

Explications:
- Routes similaires aux sprints et projets
```

---

## Fichier 38/115: backend/app/routes/ml_routes.py

**Chemin:** `backend/app/routes/ml_routes.py`

**Prompt pour IA:**
```
Créer un fichier ml_routes.py dans le dossier backend/app/routes.
Ce fichier définit les routes ML.

Contenu exact à écrire:

"""
Routes Machine Learning
"""

from flask import Blueprint
from app.controllers.ml_controller import MLController

# Créer le blueprint
ml_bp = Blueprint('ml', __name__)

# Prédiction de risque
@ml_bp.route('/predict-risk', methods=['POST'])
def predict_task_risk():
    """POST /api/ml/predict-risk - Prédire le risque de retard"""
    return MLController.predict_task_risk()

# Informations sur le modèle
@ml_bp.route('/model-info', methods=['GET'])
def get_model_info():
    """GET /api/ml/model-info - Informations sur le modèle ML"""
    return MLController.get_model_info()

Explications:
- Routes spécifiques au ML
- predict-risk: endpoint pour tester le ML
- model-info: vérifier que le modèle est chargé
```

---

# PHASE 7: BACKEND - MIDDLEWARE

## Fichier 39/115: backend/app/middleware/__init__.py

**Chemin:** `backend/app/middleware/__init__.py`

**Prompt pour IA:**
```
Créer un fichier __init__.py vide dans le dossier backend/app/middleware.

Contenu exact à écrire:

"""
Middlewares de l'application
"""

Explications:
- Fichier vide pour faire de middleware un package
```

---

## Fichier 40/115: backend/app/middleware/auth_middleware.py

**Chemin:** `backend/app/middleware/auth_middleware.py`

**Prompt pour IA:**
```
Créer un fichier auth_middleware.py dans le dossier backend/app/middleware.
Ce fichier contient les middlewares d'authentification JWT.

Contenu exact à écrire:

"""
Middleware d'authentification JWT
"""

from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity
from flask import jsonify
from functools import wraps
from app.models.user import User

def admin_required():
    """
    Décorateur pour exiger le rôle admin
    Usage: @admin_required()
    """
    def wrapper(fn):
        @wraps(fn)
        def decorator(*args, **kwargs):
            verify_jwt_in_request()
            user_id = get_jwt_identity()
            user = User.query.get(user_id)
            
            if not user or user.role != 'admin':
                return jsonify({'error': 'Accès réservé aux administrateurs'}), 403
            
            return fn(*args, **kwargs)
        return decorator
    return wrapper

def active_user_required():
    """
    Décorateur pour vérifier que le compte est actif
    """
    def wrapper(fn):
        @wraps(fn)
        def decorator(*args, **kwargs):
            verify_jwt_in_request()
            user_id = get_jwt_identity()
            user = User.query.get(user_id)
            
            if not user or not user.is_active:
                return jsonify({'error': 'Compte inactif'}), 403
            
            return fn(*args, **kwargs)
        return decorator
    return wrapper

Explications:
- verify_jwt_in_request(): vérifie que le token JWT est valide
- @wraps(fn): préserve les métadonnées de la fonction
- admin_required(): vérifie que l'utilisateur est admin
- active_user_required(): vérifie que le compte est actif
```

---

## Fichier 41/115: backend/app/middleware/error_handler.py

**Chemin:** `backend/app/middleware/error_handler.py`

**Prompt pour IA:**
```
Créer un fichier error_handler.py dans le dossier backend/app/middleware.
Ce fichier gère les erreurs globales de l'application.

Contenu exact à écrire:

"""
Gestionnaire d'erreurs global
"""

from flask import jsonify
from werkzeug.exceptions import HTTPException
import traceback

def register_error_handlers(app):
    """
    Enregistre les gestionnaires d'erreurs globaux
    """
    
    @app.errorhandler(400)
    def bad_request(error):
        """Erreur 400 - Requête invalide"""
        return jsonify({
            'error': 'Requête invalide',
            'message': str(error)
        }), 400
    
    @app.errorhandler(401)
    def unauthorized(error):
        """Erreur 401 - Non authentifié"""
        return jsonify({
            'error': 'Authentification requise',
            'message': 'Token invalide ou manquant'
        }), 401
    
    @app.errorhandler(403)
    def forbidden(error):
        """Erreur 403 - Accès interdit"""
        return jsonify({
            'error': 'Accès interdit',
            'message': str(error)
        }), 403
    
    @app.errorhandler(404)
    def not_found(error):
        """Erreur 404 - Ressource introuvable"""
        return jsonify({
            'error': 'Ressource introuvable',
            'message': str(error)
        }), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        """Erreur 500 - Erreur serveur"""
        # Log de l'erreur
        print(f"Erreur serveur: {str(error)}")
        print(traceback.format_exc())
        
        return jsonify({
            'error': 'Erreur serveur interne',
            'message': 'Une erreur est survenue'
        }), 500
    
    @app.errorhandler(Exception)
    def handle_exception(error):
        """Gestionnaire d'erreurs génériques"""
        # Si c'est une HTTPException, utiliser son code
        if isinstance(error, HTTPException):
            return jsonify({
                'error': error.name,
                'message': error.description
            }), error.code
        
        # Sinon, erreur 500
        print(f"Exception non gérée: {str(error)}")
        print(traceback.format_exc())
        
        return jsonify({
            'error': 'Erreur serveur',
            'message': str(error)
        }), 500

Explications:
- @app.errorhandler(): définit un gestionnaire pour un code d'erreur
- HTTPException: classe de base des erreurs HTTP
- traceback: affiche la stack trace pour le debug
- Toutes les erreurs sont retournées en JSON
```

---

## Fichier 42/115: backend/app/middleware/cors_middleware.py

**Chemin:** `backend/app/middleware/cors_middleware.py`

**Prompt pour IA:**
```
Créer un fichier cors_middleware.py dans le dossier backend/app/middleware.
Ce fichier configure CORS (Cross-Origin Resource Sharing) pour permettre les requêtes depuis le frontend React.

Contenu exact à écrire:

"""
Configuration CORS
"""

from flask_cors import CORS
import os

def configure_cors(app):
    """
    Configure CORS pour l'application
    Permet les requêtes depuis le frontend React
    """
    
    # Récupérer les origines autorisées depuis .env
    allowed_origins = os.getenv('CORS_ALLOWED_ORIGINS', 'http://localhost:3000').split(',')
    
    # Configurer CORS
    CORS(app, 
         resources={
             r"/api/*": {
                 "origins": allowed_origins,
                 "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
                 "allow_headers": ["Content-Type", "Authorization"],
                 "expose_headers": ["Content-Type", "Authorization"],
                 "supports_credentials": True,
                 "max_age": 3600
             }
         })
    
    print(f"✅ CORS configuré pour: {allowed_origins}")

Explications:
- CORS: permet les requêtes cross-origin (frontend → backend)
- origins: liste des domaines autorisés
- methods: méthodes HTTP autorisées
- allow_headers: headers acceptés dans les requêtes
- supports_credentials: autorise l'envoi de cookies/tokens
- max_age: durée de cache des preflight requests (OPTIONS)
```

---

## Fichier 43/115: backend/app/middleware/rate_limiter.py

**Chemin:** `backend/app/middleware/rate_limiter.py`

**Prompt pour IA:**
```
Créer un fichier rate_limiter.py dans le dossier backend/app/middleware.
Ce fichier limite le nombre de requêtes par IP pour éviter les abus.

Contenu exact à écrire:

"""
Limitation du taux de requêtes (Rate Limiting)
"""

from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

# Créer le limiteur
limiter = Limiter(
    key_func=get_remote_address,
    default_limits=["200 per day", "50 per hour"],
    storage_uri="memory://"
)

def configure_rate_limiter(app):
    """
    Configure le rate limiter pour l'application
    """
    limiter.init_app(app)
    print("✅ Rate limiter configuré")
    
    return limiter

# Décorateurs de rate limiting personnalisés

def rate_limit_auth(func):
    """
    Rate limit pour les routes d'authentification (plus strict)
    10 requêtes par minute max
    """
    return limiter.limit("10 per minute")(func)

def rate_limit_api(func):
    """
    Rate limit pour les routes API normales
    100 requêtes par minute max
    """
    return limiter.limit("100 per minute")(func)

Explications:
- get_remote_address: identifie l'utilisateur par son IP
- default_limits: limites globales (200/jour, 50/heure)
- storage_uri="memory://": stocke les compteurs en mémoire
- rate_limit_auth: limite stricte pour login/register
- rate_limit_api: limite normale pour les autres routes
```

---

# PHASE 8: BACKEND - UTILITAIRES

## Fichier 44/115: backend/app/utils/__init__.py

**Chemin:** `backend/app/utils/__init__.py`

**Prompt pour IA:**
```
Créer un fichier __init__.py vide dans le dossier backend/app/utils.

Contenu exact à écrire:

"""
Utilitaires de l'application
"""

Explications:
- Fichier vide
```

---

## Fichier 45/115: backend/app/utils/validators.py

**Chemin:** `backend/app/utils/validators.py`

**Prompt pour IA:**
```
Créer un fichier validators.py dans le dossier backend/app/utils.
Ce fichier contient des fonctions de validation des données.

Contenu exact à écrire:

"""
Fonctions de validation des données
"""

import re
from datetime import datetime

def is_valid_email(email):
    """
    Vérifie qu'un email est valide
    Returns: bool
    """
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def is_valid_phone(phone):
    """
    Vérifie qu'un numéro de téléphone est valide (format international)
    Returns: bool
    """
    pattern = r'^\+?[1-9]\d{1,14}$'
    return re.match(pattern, phone) is not None

def is_valid_password(password):
    """
    Vérifie qu'un mot de passe est valide
    Critères: min 8 caractères, 1 majuscule, 1 minuscule, 1 chiffre
    Returns: tuple (bool, str) - (valide, message)
    """
    if len(password) < 8:
        return False, "Le mot de passe doit contenir au moins 8 caractères"
    
    if not re.search(r'[A-Z]', password):
        return False, "Le mot de passe doit contenir au moins une majuscule"
    
    if not re.search(r'[a-z]', password):
        return False, "Le mot de passe doit contenir au moins une minuscule"
    
    if not re.search(r'\d', password):
        return False, "Le mot de passe doit contenir au moins un chiffre"
    
    return True, "Mot de passe valide"

def is_valid_date_format(date_string):
    """
    Vérifie qu'une date est au format YYYY-MM-DD
    Returns: bool
    """
    try:
        datetime.strptime(date_string, '%Y-%m-%d')
        return True
    except ValueError:
        return False

def is_future_date(date_string):
    """
    Vérifie qu'une date est dans le futur
    Returns: bool
    """
    try:
        date = datetime.strptime(date_string, '%Y-%m-%d').date()
        return date > datetime.now().date()
    except ValueError:
        return False

Explications:
- re.match(): vérifie qu'une string correspond à un pattern regex
- r'^...': raw string pour les regex
- datetime.strptime(): parse une date depuis une string
- Retourne True/False ou (bool, message) selon le cas
```

---

## Fichier 46/115: backend/app/utils/decorators.py

**Chemin:** `backend/app/utils/decorators.py`

**Prompt pour IA:**
```
Créer un fichier decorators.py dans le dossier backend/app/utils.
Ce fichier contient des décorateurs personnalisés.

Contenu exact à écrire:

"""
Décorateurs personnalisés
"""

from functools import wraps
from flask import request, jsonify
from flask_jwt_extended import get_jwt_identity
from app.models.project_member import ProjectMember

def project_member_required(role=None):
    """
    Décorateur pour vérifier qu'un utilisateur est membre d'un projet
    Args:
        role: rôle requis ('Owner', 'Scrum Master', etc.) - optionnel
    Usage:
        @project_member_required(role='Owner')
        def update_project(project_id):
            ...
    """
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            # Récupérer l'ID de l'utilisateur depuis le token
            current_user_id = get_jwt_identity()
            
            # Récupérer le project_id depuis les arguments
            project_id = kwargs.get('project_id') or request.json.get('project_id')
            
            if not project_id:
                return jsonify({'error': 'project_id manquant'}), 400
            
            # Vérifier que l'utilisateur est membre
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Vous devez être membre du projet'}), 403
            
            # Vérifier le rôle si spécifié
            if role and membership.role != role:
                return jsonify({'error': f'Rôle requis: {role}'}), 403
            
            return func(*args, **kwargs)
        return wrapper
    return decorator

def log_action(action_type):
    """
    Décorateur pour logger les actions importantes
    Usage:
        @log_action('task_created')
        def create_task():
            ...
    """
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            # Exécuter la fonction
            result = func(*args, **kwargs)
            
            # Logger l'action
            print(f"[LOG] Action: {action_type} - User: {get_jwt_identity()}")
            
            return result
        return wrapper
    return decorator

Explications:
- @wraps(func): préserve le nom et la doc de la fonction
- project_member_required: vérifie l'accès au projet
- kwargs.get(): récupère un argument nommé
- log_action: log les actions dans la console (peut être étendu)
```

---

## Fichier 47/115: backend/app/utils/helpers.py

**Chemin:** `backend/app/utils/helpers.py`

**Prompt pour IA:**
```
Créer un fichier helpers.py dans le dossier backend/app/utils.
Ce fichier contient des fonctions utilitaires diverses.

Contenu exact à écrire:

"""
Fonctions utilitaires diverses
"""

from datetime import datetime, timedelta

def calculate_success_rate(completed_tasks, late_tasks):
    """
    Calcule le taux de succès (tâches à l'heure / total)
    Returns: float (pourcentage)
    """
    total = completed_tasks + late_tasks
    if total == 0:
        return 100.0
    
    return (completed_tasks / total) * 100

def calculate_days_between(start_date, end_date):
    """
    Calcule le nombre de jours entre deux dates
    Args:
        start_date: date de début (date object)
        end_date: date de fin (date object)
    Returns: int (nombre de jours)
    """
    if not start_date or not end_date:
        return 0
    
    delta = end_date - start_date
    return delta.days

def format_datetime(dt):
    """
    Formate une datetime en ISO 8601
    Returns: str
    """
    if not dt:
        return None
    
    return dt.isoformat()

def parse_filters(request_args):
    """
    Parse les query parameters pour les filtres
    Args:
        request_args: request.args de Flask
    Returns: dict de filtres
    """
    filters = {}
    
    # Statut
    if 'status' in request_args:
        filters['task_status'] = request_args.get('status')
    
    # Priorité
    if 'priority' in request_args:
        filters['task_priority'] = int(request_args.get('priority'))
    
    # Type
    if 'type' in request_args:
        filters['task_type'] = request_args.get('type')
    
    # Utilisateur assigné
    if 'user_id' in request_args:
        filters['user_id'] = int(request_args.get('user_id'))
    
    return filters

def get_date_range(period='week'):
    """
    Retourne un range de dates selon la période
    Args:
        period: 'week', 'month', 'year'
    Returns: tuple (start_date, end_date)
    """
    end_date = datetime.now()
    
    if period == 'week':
        start_date = end_date - timedelta(days=7)
    elif period == 'month':
        start_date = end_date - timedelta(days=30)
    elif period == 'year':
        start_date = end_date - timedelta(days=365)
    else:
        start_date = end_date - timedelta(days=7)
    
    return start_date, end_date

Explications:
- calculate_success_rate(): calcule un pourcentage de réussite
- timedelta: représente une durée
- isoformat(): format ISO 8601 (ex: 2026-02-12T10:30:00)
- parse_filters(): extrait les filtres depuis les query params
- get_date_range(): utile pour les statistiques
```

---

## Fichier 48/115: backend/app/utils/constants.py

**Chemin:** `backend/app/utils/constants.py`

**Prompt pour IA:**
```
Créer un fichier constants.py dans le dossier backend/app/utils.
Ce fichier contient toutes les constantes de l'application.

Contenu exact à écrire:

"""
Constantes de l'application
"""

# Types de tâches
TASK_TYPES = [
    'Feature Development',
    'Bug Fixing',
    'Code Review',
    'Testing',
    'Documentation',
    'Refactoring',
    'Deployment',
    'Research'
]

# Statuts de tâches
TASK_STATUSES = [
    'To Do',
    'In Progress',
    'In Review',
    'Done',
    'Blocked'
]

# Étapes de tâches (pour Kanban)
TASK_STAGES = [
    'Backlog',
    'Sprint Planning',
    'In Development',
    'Code Review',
    'Testing',
    'Done'
]

# Niveaux de priorité
TASK_PRIORITIES = {
    1: 'Très basse',
    2: 'Basse',
    3: 'Moyenne',
    4: 'Haute',
    5: 'Critique'
}

# Rôles utilisateur
USER_ROLES = [
    'admin',
    'member'
]

# Rôles dans un projet
PROJECT_ROLES = [
    'Owner',
    'Scrum Master',
    'Developer',
    'Reviewer'
]

# Compétences techniques
TECHNICAL_SKILLS = [
    'Python',
    'JavaScript',
    'Java',
    'C++',
    'PHP',
    'Ruby',
    'Go',
    'React',
    'Angular',
    'Vue.js',
    'Django',
    'Flask',
    'Spring',
    'Node.js',
    'Docker',
    'Kubernetes',
    'AWS',
    'Azure',
    'MySQL',
    'PostgreSQL',
    'MongoDB',
    'Redis'
]

# Version du modèle ML
ML_MODEL_VERSION = '1.0'

# Seuils de risque ML
RISK_THRESHOLDS = {
    'low': 0.3,      # < 30% = risque faible
    'medium': 0.6,   # 30-60% = risque moyen
    'high': 1.0      # > 60% = risque élevé
}

Explications:
- Définit toutes les valeurs constantes utilisées dans l'app
- Facilite la maintenance (modification en un seul endroit)
- TASK_TYPES, TASK_STATUSES: listes de valeurs valides
- RISK_THRESHOLDS: seuils pour catégoriser le risque ML
```

---

# PHASE 9: BACKEND - SCHÉMAS DE VALIDATION

## Fichier 49/115: backend/app/schemas/__init__.py

**Chemin:** `backend/app/schemas/__init__.py`

**Prompt pour IA:**
```
Créer un fichier __init__.py vide dans le dossier backend/app/schemas.

Contenu exact à écrire:

"""
Schémas de validation Marshmallow
"""

Explications:
- Fichier vide
```

Maintenant je vais continuer avec les schémas et ensuite le reste...

Voulez-vous que je continue avec les schémas de validation, puis le reste du backend, et enfin le frontend? Ou préférez-vous que je crée le document complet en une seule fois?