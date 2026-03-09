# """
# Controller sprints - Gère les opérations CRUD sur les sprints
# """

from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.sprint import Sprint
from app.models.project_member import ProjectMember
from app.extensions import db
from datetime import datetime

class SprintController:
    
    @staticmethod
    @jwt_required()
    def create_sprint():
        # """
        # POST /api/sprints
        # Crée un nouveau sprint
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            data = request.get_json()
            
            # Vérifier les champs obligatoires
            required_fields = ['sprint_name', 'sprint_start_date', 'sprint_end_date', 'project_id']
            for field in required_fields:
                if field not in data:
                    return jsonify({'error': f'Champ obligatoire manquant: {field}'}), 400
            
            # Vérifier que l'utilisateur est membre du projet
            membership = ProjectMember.query.filter_by(
                project_id=data['project_id'],
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Vous devez être membre du projet'}), 403
            
            # Convertir les dates
            start_date = datetime.strptime(data['sprint_start_date'], '%Y-%m-%d').date()
            end_date = datetime.strptime(data['sprint_end_date'], '%Y-%m-%d').date()
            
            # Vérifier que end_date > start_date
            if end_date <= start_date:
                return jsonify({'error': 'La date de fin doit être après la date de début'}), 400
            
            # Créer le sprint
            new_sprint = Sprint(
                sprint_name=data['sprint_name'],
                sprint_start_date=start_date,
                sprint_end_date=end_date,
                project_id=data['project_id']
            )
            
            db.session.add(new_sprint)
            db.session.commit()
            
            return jsonify({
                'message': 'Sprint créé avec succès',
                'sprint': new_sprint.to_dict()
            }), 201
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_sprints_by_project(project_id):
        # """
        # GET /api/sprints/project/<project_id>
        # Récupère tous les sprints d'un projet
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
            
            sprints = Sprint.query.filter_by(project_id=project_id).order_by(Sprint.sprint_start_date.desc()).all()
            sprints_list = [s.to_dict() for s in sprints]
            
            return jsonify({
                'sprints': sprints_list,
                'total': len(sprints_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_sprint_by_id(sprint_id):
        # """
        # GET /api/sprints/<sprint_id>
        # Récupère un sprint par son ID
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            sprint = Sprint.query.get(sprint_id)
            
            if not sprint:
                return jsonify({'error': 'Sprint introuvable'}), 404
            
            # Vérifier l'accès au projet
            membership = ProjectMember.query.filter_by(
                project_id=sprint.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Vous n\'avez pas accès à ce sprint'}), 403
            
            return jsonify({'sprint': sprint.to_dict()}), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def update_sprint(sprint_id):
        # """
        # PUT /api/sprints/<sprint_id>
        # Met à jour un sprint
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            sprint = Sprint.query.get(sprint_id)
            
            if not sprint:
                return jsonify({'error': 'Sprint introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=sprint.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            data = request.get_json()
            
            # Mettre à jour
            if 'sprint_name' in data:
                sprint.sprint_name = data['sprint_name']
            if 'sprint_end_date' in data:
                sprint.sprint_end_date = datetime.strptime(data['sprint_end_date'], '%Y-%m-%d').date()
            
            db.session.commit()
            
            return jsonify({
                'message': 'Sprint mis à jour avec succès',
                'sprint': sprint.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def delete_sprint(sprint_id):
        # """
        # DELETE /api/sprints/<sprint_id>
        # Supprime un sprint
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            sprint = Sprint.query.get(sprint_id)
            
            if not sprint:
                return jsonify({'error': 'Sprint introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=sprint.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            db.session.delete(sprint)
            db.session.commit()
            
            return jsonify({'message': 'Sprint supprimé avec succès'}), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_all_sprints():
        # """
        # GET /api/sprints
        # Récupère tous les sprints (filtrés par projet si query param)
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            from flask import request
            project_id = request.args.get('project_id', type=int)
            
            if project_id:
                # Vérifier l'accès au projet
                membership = ProjectMember.query.filter_by(
                    project_id=project_id,
                    user_id=current_user_id
                ).first()
                
                if not membership:
                    return jsonify({'error': 'Accès non autorisé'}), 403
                
                sprints = Sprint.query.filter_by(project_id=project_id).order_by(Sprint.sprint_start_date.desc()).all()
            else:
                # Récupérer tous les sprints des projets de l'utilisateur
                user_projects = ProjectMember.query.filter_by(user_id=current_user_id).all()
                project_ids = [pm.project_id for pm in user_projects]
                sprints = Sprint.query.filter(Sprint.project_id.in_(project_ids)).order_by(Sprint.sprint_start_date.desc()).all()
            
            sprints_list = [s.to_dict() for s in sprints]
            
            return jsonify({
                'sprints': sprints_list,
                'total': len(sprints_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_sprint_tasks(sprint_id):
        # """
        # GET /api/sprints/<sprint_id>/tasks
        # Récupère toutes les tâches d'un sprint
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            sprint = Sprint.query.get(sprint_id)
            
            if not sprint:
                return jsonify({'error': 'Sprint introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=sprint.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            from app.models.task import Task
            tasks = Task.query.filter_by(sprint_id=sprint_id).all()
            tasks_list = [t.to_dict() for t in tasks]
            
            return jsonify({
                'tasks': tasks_list,
                'total': len(tasks_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500