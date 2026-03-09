
# """
# Service d'authentification - Gère l'inscription et la connexion
# """

from app.extensions import db, bcrypt
from app.models.user import User
from flask import jsonify
from flask_jwt_extended import create_access_token
from datetime import timedelta

class AuthService:
    
    @staticmethod
    def register_user(data):
        # """
        # Inscrit un nouvel utilisateur
        # Args:
        #     data: dict avec full_name, email, password, phone_number, etc.
        # Returns:
        #     tuple: (message, status_code)
        # """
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
        # """
        # Connecte un utilisateur et génère un token JWT
        # Args:
        #     email: email de l'utilisateur
        #     password: mot de passe en clair
        # Returns:
        #     tuple: (response, status_code)
        # """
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
            # Flask-JWT-Extended attend un "sub" (subject) de type string
            identity=str(user.user_id),
            expires_delta=timedelta(hours=24)
        )
        
        return {
            'message': 'Connexion réussie',
            'access_token': access_token,
            'user': user.to_dict()
        }, 200
    
    @staticmethod
    def get_user_by_id(user_id):
        # """
        # Récupère un utilisateur par son ID
        # """
        user = User.query.get(user_id)
        if not user:
            return {'error': 'Utilisateur introuvable'}, 404
        return {'user': user.to_dict()}, 200
    
    @staticmethod 
    def deactivate_user(user_id): 
        # """ Désactive un utilisateur (admin only) 
        # """ 
        user = User.query.get(user_id) 
        if not user: 
            return {'error': 'Utilisateur introuvable'}, 404 
        user.is_active = False 
        db.session.commit() 
        return {'message': 'Utilisateur désactivé'}, 200
    
    @staticmethod 
    def activate_user(user_id): 
        # """ Active un utilisateur (admin only) """ 
        user = User.query.get(user_id) 
        if not user: 
            return {'error': 'Utilisateur introuvable'}, 404 
        user.is_active = True 
        db.session.commit() 
        return {'message': 'Utilisateur activé'}, 200

