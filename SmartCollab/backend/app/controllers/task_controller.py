# """
# Controller tâches - Gère les opérations CRUD sur les tâches
# """

from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.task import Task
from app.models.user import User
from app.models.project_member import ProjectMember
from app.services.ml_service import MLService
from app.services.notification_service import NotificationService
from app.extensions import db
from datetime import datetime

class TaskController:
    
    @staticmethod
    @jwt_required()
    def create_task():
        # """
        # POST /api/tasks
        # Crée une nouvelle tâche (avec prédiction ML)
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            data = request.get_json()
            
            # Vérifier les champs obligatoires
            required_fields = [
                'task_name', 'task_type', 'task_complexity',
                'required_experience_level', 'task_priority',
                'estimated_time_hours', 'user_id', 'project_id',
                'sprint_id', 'start_date'
            ]
            
            for field in required_fields:
                if field not in data:
                    return jsonify({'error': f'Champ obligatoire manquant: {field}'}), 400
            
            # Valider les contraintes des champs
            # task_complexity doit être entre 1 et 7
            if not isinstance(data['task_complexity'], (int, float)) or data['task_complexity'] < 1 or data['task_complexity'] > 7:
                return jsonify({'error': 'task_complexity doit être un nombre entre 1 et 7'}), 400
            
            # required_experience_level doit être entre 1 et 10
            if not isinstance(data['required_experience_level'], (int, float)) or data['required_experience_level'] < 1 or data['required_experience_level'] > 10:
                return jsonify({'error': 'required_experience_level doit être un nombre entre 1 et 10'}), 400
            
            # task_priority doit être entre 1 et 5
            if not isinstance(data['task_priority'], (int, float)) or data['task_priority'] < 1 or data['task_priority'] > 5:
                return jsonify({'error': 'task_priority doit être un nombre entre 1 et 5'}), 400
            
            # estimated_time_hours doit être > 0
            if not isinstance(data['estimated_time_hours'], (int, float)) or data['estimated_time_hours'] <= 0:
                return jsonify({'error': 'estimated_time_hours doit être un nombre positif'}), 400
            
            # Vérifier l'accès au projet
            membership = ProjectMember.query.filter_by(
                project_id=data['project_id'],
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Vous devez être membre du projet'}), 403
            
            # Récupérer les infos de l'utilisateur assigné
            assigned_user = User.query.get(data['user_id'])
            
            if not assigned_user:
                return jsonify({'error': 'Utilisateur assigné introuvable'}), 404
            
            # Créer la tâche
            new_task = Task(
                task_name=data['task_name'],
                task_type=data['task_type'],
                task_complexity=data['task_complexity'],
                required_experience_level=data['required_experience_level'],
                task_priority=data['task_priority'],
                estimated_time_hours=data['estimated_time_hours'],
                task_description=data.get('task_description', None),
                task_status=data.get('task_status', 'InProgress'),  # 'InProgress', 'Completed' ou 'Late'
                task_stage=data.get('task_stage', 'Backlog'),  # 'Backlog', 'In Progress', 'Code Review', 'Testing', 'Done'
                user_id=data['user_id'],
                project_id=data['project_id'],
                sprint_id=data['sprint_id'],
                start_date=datetime.strptime(data['start_date'], '%Y-%m-%d').date()
            )
            
            db.session.add(new_task)
            db.session.flush()
            
            # Faire une prédiction ML basée sur les données disponibles
            task_data = {
                'task_complexity': new_task.task_complexity,
                'required_experience_level': new_task.required_experience_level,
                'task_type': new_task.task_type,
                'task_priority': new_task.task_priority,
                'estimated_time_hours': float(new_task.estimated_time_hours),
                'primary_skill_mastery_score': float(assigned_user.primary_skill_mastery_score),
                'work_commitment_score': float(assigned_user.work_commitment_score),
                'primary_skill_experience_months': assigned_user.primary_skill_experience_months,
                'weekly_sprint_available_hours': assigned_user.weekly_sprint_available_hours,
                'has_secondary_skill': 1 if assigned_user.secondary_skill else 0,
            }
            
            prediction = MLService.predict_task_risk(task_data)
            ml_prediction = MLService.save_prediction(new_task.task_id, prediction)
            
            # Mettre à jour le score de risque de la tâche
            if ml_prediction:
                new_task.ai_risk_score = ml_prediction.get('predicted_risk_score', 0)
            
            db.session.commit()
            
            # Envoyer notification
            NotificationService.notify_task_created(new_task, assigned_user)
            
            # Alerte si risque élevé
            if prediction.get('predicted_risk_score', 0) > 70:
                NotificationService.notify_ml_high_risk_detected(
                    new_task,
                    prediction.get('predicted_risk_score', 0)
                )
            
            return jsonify({
                'message': 'Tâche créée avec succès',
                'task': new_task.to_dict(),
                'ml_prediction': prediction
            }), 201
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_tasks_by_project(project_id):
        # """
        # GET /api/tasks/project/<project_id>
        # Récupère toutes les tâches d'un projet
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            tasks = Task.query.filter_by(project_id=project_id).all()
            tasks_list = [t.to_dict() for t in tasks]
            
            return jsonify({
                'tasks': tasks_list,
                'total': len(tasks_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_task_by_id(task_id):
        # """
        # GET /api/tasks/<task_id>
        # Récupère une tâche par son ID
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            task = Task.query.get(task_id)
            
            if not task:
                return jsonify({'error': 'Tâche introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=task.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            return jsonify({'task': task.to_dict()}), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def update_task(task_id):
        # """
        # PUT /api/tasks/<task_id>
        # Met à jour une tâche
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            task = Task.query.get(task_id)
            
            if not task:
                return jsonify({'error': 'Tâche introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=task.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            data = request.get_json()
            old_status = task.task_status
            
            # Mettre à jour les champs autorisés
            updatable_fields = [
                'task_name', 'task_status', 'task_stage', 'task_priority',
                'estimated_time_hours', 'actual_time_hours', 'end_date'
            ]
            
            for field in updatable_fields:
                if field in data:
                    if field == 'end_date' and data[field]:
                        setattr(task, field, datetime.strptime(data[field], '%Y-%m-%d').date())
                    else:
                        setattr(task, field, data[field])
            
            db.session.commit()
            
            # Notification si changement de statut
            new_status = task.task_status
            if old_status != new_status:
                NotificationService.notify_task_status_changed(task, old_status, new_status)
            
            return jsonify({
                'message': 'Tâche mise à jour avec succès',
                'task': task.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def delete_task(task_id):
        # """
        # DELETE /api/tasks/<task_id>
        # Supprime une tâche
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            task = Task.query.get(task_id)
            
            if not task:
                return jsonify({'error': 'Tâche introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=task.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            db.session.delete(task)
            db.session.commit()
            
            return jsonify({'message': 'Tâche supprimée avec succès'}), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def update_task_status(task_id):
        # """
        # PATCH /api/tasks/<task_id>/status
        # Met à jour uniquement le statut d'une tâche
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            task = Task.query.get(task_id)
            
            if not task:
                return jsonify({'error': 'Tâche introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=task.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            data = request.get_json()
            
            if 'task_status' not in data:
                return jsonify({'error': 'task_status est obligatoire'}), 400
            
            # Normaliser et valider le statut fourni par le client
            status_map = {
                'in progress': 'InProgress',
                'inprogress': 'InProgress',
                'in_progress': 'InProgress',
                'done': 'Completed',
                'completed': 'Completed',
                'late': 'Late',
                'to do': 'InProgress',
                'todo': 'InProgress'
            }

            incoming_status = str(data['task_status']).strip()
            key = incoming_status.replace('-', ' ').replace('_', ' ').lower()
            mapped_status = status_map.get(key)

            if not mapped_status:
                return jsonify({'error': f"task_status invalide: {data['task_status']}"}), 400

            old_status = task.task_status
            task.task_status = mapped_status
            
            db.session.commit()
            
            return jsonify({
                'message': 'Statut de la tâche mis à jour avec succès',
                'task': {'task_id': task.task_id, 'task_status': task.task_status}
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_all_tasks():
        # """
        # GET /api/tasks
        # Récupère toutes les tâches (filtrées par projet si query param)
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            from flask import request
            
            # Récupérer les paramètres de filtrage
            project_id = request.args.get('project_id', type=int)
            sprint_id = request.args.get('sprint_id', type=int)
            status = request.args.get('status', type=str)
            user_id = request.args.get('user_id', type=int)
            
            # Récupérer tous les projets de l'utilisateur
            user_projects = ProjectMember.query.filter_by(user_id=current_user_id).all()
            accessible_project_ids = [pm.project_id for pm in user_projects]
            
            # Construire la requête
            query = Task.query.filter(Task.project_id.in_(accessible_project_ids))
            
            if project_id:
                if project_id not in accessible_project_ids:
                    return jsonify({'error': 'Accès non autorisé à ce projet'}), 403
                query = query.filter_by(project_id=project_id)
            
            if sprint_id:
                query = query.filter_by(sprint_id=sprint_id)
            
            if status:
                query = query.filter_by(task_status=status)
            
            if user_id:
                query = query.filter_by(user_id=user_id)
            
            tasks = query.order_by(Task.task_id.desc()).all()
            tasks_list = [t.to_dict() for t in tasks]
            
            return jsonify({
                'tasks': tasks_list,
                'total': len(tasks_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def add_task_comment(task_id):
        # """
        # POST /api/tasks/<task_id>/comments
        # Ajoute un commentaire à une tâche
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            task = Task.query.get(task_id)
            
            if not task:
                return jsonify({'error': 'Tâche introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=task.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            data = request.get_json()
            
            if 'comment_text' not in data:
                return jsonify({'error': 'comment_text est obligatoire'}), 400
            
            from app.models.task_comment import TaskComment
            
            new_comment = TaskComment(
                task_id=task_id,
                user_id=current_user_id,
                comment_text=data['comment_text']
            )
            
            db.session.add(new_comment)
            db.session.commit()
            
            return jsonify({
                'message': 'Commentaire ajouté avec succès',
                'comment': new_comment.to_dict()
            }), 201
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_task_comments(task_id):
        # """
        # GET /api/tasks/<task_id>/comments
        # Récupère tous les commentaires d'une tâche
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            task = Task.query.get(task_id)
            
            if not task:
                return jsonify({'error': 'Tâche introuvable'}), 404
            
            # Vérifier l'accès
            membership = ProjectMember.query.filter_by(
                project_id=task.project_id,
                user_id=current_user_id
            ).first()
            
            if not membership:
                return jsonify({'error': 'Accès non autorisé'}), 403
            
            from app.models.task_comment import TaskComment
            
            comments = TaskComment.query.filter_by(task_id=task_id).order_by(TaskComment.created_at.desc()).all()
            comments_list = [c.to_dict() for c in comments]
            
            return jsonify({
                'comments': comments_list,
                'total': len(comments_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500
    
    @staticmethod
    @jwt_required()
    def get_tasks_by_user(user_id):
        # """
        # GET /api/users/<user_id>/tasks
        # Récupère toutes les tâches assignées à un utilisateur
        # """
        try:
            raw_identity = get_jwt_identity()
            try:
                current_user_id = int(raw_identity)
            except (TypeError, ValueError):
                return jsonify({'error': 'Token invalide'}), 401
            
            # Vérifier que l'utilisateur demande ses propres tâches ou a accès
            if int(user_id) != current_user_id:
                # Vérifier si l'utilisateur est admin ou appartient au même projet
                user = User.query.get(user_id)
                if not user:
                    return jsonify({'error': 'Utilisateur introuvable'}), 404
            
            tasks = Task.query.filter_by(user_id=user_id).order_by(Task.task_id.desc()).all()
            
            # Filtrer par projets accessibles
            user_projects = ProjectMember.query.filter_by(user_id=current_user_id).all()
            accessible_project_ids = [pm.project_id for pm in user_projects]
            
            filtered_tasks = [t for t in tasks if t.project_id in accessible_project_ids or int(user_id) == current_user_id]
            
            tasks_list = [t.to_dict() for t in filtered_tasks]
            
            return jsonify({
                'tasks': tasks_list,
                'total': len(tasks_list)
            }), 200
            
        except Exception as e:
            return jsonify({'error': f'Erreur serveur: {str(e)}'}), 500