import os
from datetime import timedelta

class DevelopmentConfig:
    # """Configuration pour l'environnement de développement"""
    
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
    
    # Configuration JWT - Où chercher le token
    JWT_TOKEN_LOCATION = ['headers']
    JWT_HEADER_NAME = 'Authorization'
    JWT_HEADER_TYPE = 'Bearer'
    
    # Durée de validité du token JWT (24 heures en dev)
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=24)
    
    # CORS
    CORS_ORIGINS = ['http://localhost:3000', 'http://127.0.0.1:3000']
    
    # Upload de fichiers
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16 MB max