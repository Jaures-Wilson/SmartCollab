# """
# Configuration CORS
# """

from flask_cors import CORS
import os

def configure_cors(app):
    # """
    # Configure CORS pour l'application
    # Permet les requêtes depuis le frontend React
    # """
    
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