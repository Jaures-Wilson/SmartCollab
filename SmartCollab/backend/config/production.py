import os
from datetime import timedelta

class ProductionConfig:
    # """Configuration pour l'environnement de production"""
    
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
    
    # Configuration JWT - Où chercher le token
    JWT_TOKEN_LOCATION = ['headers']
    JWT_HEADER_NAME = 'Authorization'
    JWT_HEADER_TYPE = 'Bearer'
    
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