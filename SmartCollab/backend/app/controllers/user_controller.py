# """
# Controller utilisateurs - Gère les opérations CRUD sur les users
# """

from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.user import User
from app.extensions import db, bcrypt

class UserController:
    
    @staticmethod
    @jwt_required()
    def get_current_user():
        # """
        # GET /api/users/me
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
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def update_profile():
        # """
        # PUT /api/users/me
        # Met à jour le profil de l'utilisateur connecté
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
        # """
        # GET /api/users
        # Récupère la liste de tous les utilisateurs
        # """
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
        # """
        # GET /api/users/<user_id>
        # Récupère un utilisateur par son ID
        # """
        try:
            user = User.query.get(user_id)
            
            if not user:
                return jsonify({'error': 'Utilisateur introuvable'}), 404
            
            return jsonify({'user': user.to_dict()}), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def update_user_by_id(user_id):
        # """
        # PUT /api/users/<user_id>
        # Met à jour un utilisateur spécifique
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            user = User.query.get(user_id)
            
            if not user:
                return jsonify({'error': 'Utilisateur introuvable'}), 404
            
            # Vérifier que l'utilisateur met à jour son propre profil ou est admin
            if current_user_id != user_id:
                return jsonify({'error': 'Vous ne pouvez mettre à jour que votre profil'}), 403
            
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
                'message': 'Utilisateur mis à jour avec succès',
                'user': user.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def delete_user(user_id):
        # """
        # DELETE /api/users/<user_id>
        # Désactive un utilisateur (soft delete)
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            user = User.query.get(user_id)
            
            if not user:
                return jsonify({'error': 'Utilisateur introuvable'}), 404
            
            # Vérifier que l'utilisateur supprime son propre compte ou est admin
            if current_user_id != user_id:
                return jsonify({'error': 'Vous ne pouvez supprimer que votre compte'}), 403
            
            # Soft delete
            user.is_active = False
            db.session.commit()
            
            return jsonify({
                'message': 'Utilisateur désactivé avec succès'
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500

    @staticmethod
    @jwt_required()
    def reactivate_user(user_id):
        # """
        # POST /api/users/<user_id>/reactivate
        # Réactive un utilisateur (soft undelete). Accessible par l'utilisateur lui-même ou par un admin.
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401

            current_user = User.query.get(current_user_id)
            if not current_user:
                return jsonify({'error': 'Utilisateur courant introuvable'}), 404

            user = User.query.get(user_id)
            if not user:
                return jsonify({'error': 'Utilisateur introuvable'}), 404

            # Autorisation: soit l'utilisateur réactive son propre compte (si possible), soit un admin
            if current_user.role != 'admin' and current_user_id != user_id:
                return jsonify({'error': 'Accès refusé'}), 403

            user.is_active = True
            db.session.commit()

            return jsonify({
                'message': 'Utilisateur réactivé avec succès',
                'user': user.to_dict()
            }), 200

        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500