# """
# Controller d'authentification - Gère les requêtes d'inscription et connexion
# """

from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.auth_service import AuthService
from app.models.user import User

class AuthController:
    
    @staticmethod
    def register():
        # """
        # POST /api/auth/register
        # Inscrit un nouvel utilisateur
        # """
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
        # """
        # POST /api/auth/login
        # Connecte un utilisateur et retourne un token JWT
        # """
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
        # """
        # POST /api/auth/logout
        # Déconnecte l'utilisateur (côté client surtout)
        # """
        # JWT est stateless, la déconnexion se fait côté client en supprimant le token
        return jsonify({'message': 'Déconnexion réussie'}), 200
    
    @staticmethod
    @jwt_required()
    def get_current_user():
        # """
        # GET /api/auth/me
        # Récupère le profil de l'utilisateur connecté
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            user = User.query.get(current_user_id)
            
            if not user:
                return jsonify({'error': 'Utilisateur introuvable'}), 404
            
            return jsonify({'user': user.to_dict()}), 200
            
        except Exception as e:
            import traceback
            print(f"Erreur dans get_current_user: {str(e)}")
            print(traceback.format_exc())
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500