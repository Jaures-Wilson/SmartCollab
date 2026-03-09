# """
# Service de notifications - Centralise toutes les notifications
# """

from app.services.email_service import EmailService

class NotificationService:
    
    @staticmethod
    def notify_task_created(task, user):
        # """
        # Notifie quand une nouvelle tâche est créée et assignée
        # Args:
        #     task: objet Task
        #     user: objet User assigné
        # """
        if user and user.email:
            EmailService.send_task_assignment_notification(
                user_email=user.email,
                user_name=user.full_name,
                task_name=task.task_name
            )
    
    @staticmethod
    def notify_task_status_changed(task, old_status, new_status):
        # """
        # Notifie quand le statut d'une tâche change
        # """
        # Pour l'instant, on log juste
        # Peut être étendu pour envoyer des emails ou notifications push
        print(f"Tâche {task.task_name}: {old_status} -> {new_status}")
    
    @staticmethod
    def notify_sprint_deadline_approaching(sprint, days_left):
        # """
        # Notifie quand la deadline d'un sprint approche
        # """
        # À implémenter selon les besoins
        print(f"Sprint {sprint.sprint_name}: {days_left} jours restants")
    
    @staticmethod
    def notify_ml_high_risk_detected(task, risk_score):
        # """
        # Notifie quand le ML détecte un risque élevé de retard
        # """
        if risk_score > 0.7:  # Risque > 70%
            print(f"ALERTE: Tâche {task.task_name} a {risk_score*100}% de risque de retard")