# """
# Controller projets - Gère les opérations CRUD sur les projets
# """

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
        # """
        # POST /api/projects
        # Crée un nouveau projet
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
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
                role_in_project='Owner'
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
        # """
        # GET /api/projects
        # Récupère tous les projets (et ajoute automatiquement l'utilisateur comme membre s'il ne l'est pas)
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            # Récupérer TOUS les projets
            projects = Project.query.all()
            
            # Pour chaque projet, vérifier si l'utilisateur est membre
            # Si non, l'ajouter automatiquement
            for project in projects:
                existing_membership = ProjectMember.query.filter_by(
                    project_id=project.project_id,
                    user_id=current_user_id
                ).first()
                
                if not existing_membership:
                    # Ajouter l'utilisateur comme Developer par défaut
                    new_member = ProjectMember(
                        project_id=project.project_id,
                        user_id=current_user_id,
                        role_in_project='Developer'
                    )
                    db.session.add(new_member)
            
            db.session.commit()
            
            projects_list = [p.to_dict() for p in projects]
            
            return jsonify({
                'projects': projects_list,
                'total': len(projects_list)
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_project_by_id(project_id):
        # """
        # GET /api/projects/<project_id>
        # Récupère un projet par son ID
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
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
        # """
        # PUT /api/projects/<project_id>
        # Met à jour un projet
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            # Vérifier que l'utilisateur est Owner
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id,
                role_in_project='Owner'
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
        # """
        # DELETE /api/projects/<project_id>
        # Supprime un projet
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            # Vérifier que l'utilisateur est Owner
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id,
                role_in_project='Owner'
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
    
    @staticmethod
    @jwt_required()
    def get_project_members(project_id):
        # """
        # GET /api/projects/<project_id>/members
        # Récupère les membres d'un projet
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            project = Project.query.get(project_id)
            
            if not project:
                return jsonify({'error': 'Projet introuvable'}), 404
            
            # Récupérer tous les membres du projet
            members = ProjectMember.query.filter_by(project_id=project_id).all()
            members_list = []
            
            for member in members:
                from app.models.user import User
                user = User.query.get(member.user_id)
                if user:
                    members_list.append({
                        'user_id': user.user_id,
                        'full_name': user.full_name,
                        'email': user.email,
                        'role': member.role_in_project,
                        'primary_skill': user.primary_skill,
                        'joined_at': member.joined_at.isoformat() if member.joined_at else None
                    })
            
            return jsonify({
                'members': members_list,
                'total': len(members_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def add_project_member(project_id):
        # """
        # POST /api/projects/<project_id>/members
        # Ajoute un membre au projet
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            # Vérifier que l'utilisateur est Owner du projet
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id,
                role_in_project='Owner'
            ).first()
            
            if not membership:
                return jsonify({'error': 'Seul l\'owner peut ajouter des membres'}), 403
            
            project = Project.query.get(project_id)
            
            if not project:
                return jsonify({'error': 'Projet introuvable'}), 404
            
            data = request.get_json()
            
            # Vérifier que user_id est fourni
            if 'user_id' not in data:
                return jsonify({'error': 'user_id est obligatoire'}), 400
            
            user_id_to_add = data['user_id']
            
            # Vérifier que l'utilisateur existe
            from app.models.user import User
            user = User.query.get(user_id_to_add)
            
            if not user:
                return jsonify({'error': 'Utilisateur introuvable'}), 404
            
            # Vérifier que l'utilisateur n'est pas déjà membre
            existing_member = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=user_id_to_add
            ).first()
            
            if existing_member:
                return jsonify({'error': 'Utilisateur est déjà membre du projet'}), 409
            
            # Ajouter le membre (avec rôle spécifié ou Developer par défaut)
            role = data.get('role_in_project', 'Developer')
            new_member = ProjectMember(
                project_id=project_id,
                user_id=user_id_to_add,
                role_in_project=role
            )
            db.session.add(new_member)
            db.session.commit()
            
            return jsonify({
                'message': 'Membre ajouté avec succès',
                'member': {
                    'user_id': user.user_id,
                    'full_name': user.full_name,
                    'email': user.email,
                    'role': role
                }
            }), 201
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def remove_project_member(project_id, user_id):
        # """
        # DELETE /api/projects/<project_id>/members/<user_id>
        # Retire un membre du projet
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            # Vérifier que l'utilisateur est Owner du projet
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id,
                role_in_project='Owner'
            ).first()
            
            if not membership:
                return jsonify({'error': 'Seul l\'owner peut retirer des membres'}), 403
            
            # Vérifier que le projet existe
            project = Project.query.get(project_id)
            
            if not project:
                return jsonify({'error': 'Projet introuvable'}), 404
            
            # Empêcher de retirer le Owner
            if int(user_id) == current_user_id:
                return jsonify({'error': 'Vous ne pouvez pas vous retirer vous-même'}), 400
            
            # Trouver et supprimer le membre
            member_to_remove = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=user_id
            ).first()
            
            if not member_to_remove:
                return jsonify({'error': 'Membre introuvable dans ce projet'}), 404
            
            db.session.delete(member_to_remove)
            db.session.commit()
            
            return jsonify({'message': 'Membre retiré avec succès'}), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500