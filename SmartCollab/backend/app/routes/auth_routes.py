# """
# Routes d'authentification
# """

from flask import Blueprint, jsonify
from app.controllers.auth_controller import AuthController

# Créer le blueprint
auth_bp = Blueprint('auth', __name__)

# Route d'inscription
@auth_bp.route('/register', methods=['POST'])
def register():
    # """POST /api/auth/register - Inscription"""
    return AuthController.register()

# Route de connexion
@auth_bp.route('/login', methods=['POST'])
def login():
    # """POST /api/auth/login - Connexion"""
    return AuthController.login()

# Route de déconnexion
@auth_bp.route('/logout', methods=['POST'])
def logout():
    # """POST /api/auth/logout - Déconnexion"""
    return AuthController.logout()

# Route de test pour déboguer les headers
@auth_bp.route('/test-headers', methods=['GET'])
def test_headers():
    # """Route de test pour voir les headers reçus"""
    from flask import request
    headers_info = {
        'authorization_header': request.headers.get('Authorization'),
        'all_headers': dict(request.headers),
        'jwt_config': {
            'token_location': request.app.config.get('JWT_TOKEN_LOCATION'),
            'header_name': request.app.config.get('JWT_HEADER_NAME'),
            'header_type': request.app.config.get('JWT_HEADER_TYPE')
        }
    }
    return jsonify(headers_info), 200

# Route pour obtenir l'utilisateur connecté
@auth_bp.route('/me', methods=['GET'])
def get_current_user():
    # """GET /api/auth/me - Profil de l'utilisateur connecté"""
    return AuthController.get_current_user()