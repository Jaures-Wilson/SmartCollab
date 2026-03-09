import os
from datetime import timedelta

class TestingConfig:
    # """Configuration pour les tests unitaires"""
    
    # Mode test activé
    DEBUG = False
    TESTING = True
    
    # Base de données de test séparée
    SQLALCHEMY_DATABASE_URI = 'mysql+pymysql://root:@localhost/smartcollab_test'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # Clés secrètes pour les tests
    SECRET_KEY = 'test-secret-key'
    JWT_SECRET_KEY = 'test-jwt-secret'
    
    # Configuration JWT - Où chercher le token
    JWT_TOKEN_LOCATION = ['headers']
    JWT_HEADER_NAME = 'Authorization'
    JWT_HEADER_TYPE = 'Bearer'
    
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=1)
    
    # CORS
    CORS_ORIGINS = ['http://localhost:3000']
    
    # Désactive la protection CSRF pour les tests
    WTF_CSRF_ENABLED = False
    
    # Upload configuration
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16 MB max