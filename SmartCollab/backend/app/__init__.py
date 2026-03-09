# """
# Factory de l'application Flask
# """

import os
from flask import Flask, jsonify
from config import config
from app.extensions import db, jwt, cors, migrate, bcrypt
from app.middleware.error_handler import register_error_handlers
from app.middleware.cors_middleware import configure_cors
from app.services.ml_service import MLService

def create_app(config_name=None):
#     """
#     Crée et configure l'application Flask
#     Args:
#         config_name: 'development', 'production', ou 'testing'
#     Returns:
#         app: instance Flask configurée
#     """
    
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
    
    # Configurer les gestionnaires d'erreurs JWT
    from flask_jwt_extended.exceptions import JWTDecodeError, NoAuthorizationError
    
    @jwt.expired_token_loader
    def expired_token_callback(jwt_header, jwt_payload):
        return jsonify({'error': 'Token expiré', 'msg': 'Le token JWT a expiré'}), 401
    
    @jwt.invalid_token_loader
    def invalid_token_callback(error):
        return jsonify({'error': 'Token invalide', 'msg': str(error)}), 401
    
    @jwt.unauthorized_loader
    def missing_token_callback(error):
        return jsonify({
            'error': 'Token manquant',
            'msg': str(error),
            'hint': 'Assurez-vous d\'envoyer le header: Authorization: Bearer <token>'
        }), 401
    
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