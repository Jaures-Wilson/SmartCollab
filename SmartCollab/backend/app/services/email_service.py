# """
# Service d'envoi d'emails - Notifications par email
# """

import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

class EmailService:
    
    @staticmethod
    def send_email(to_email, subject, body, html_body=None):
        # """
        # Envoie un email
        # Args:
        #     to_email: destinataire
        #     subject: sujet de l'email
        #     body: contenu texte brut
        #     html_body: contenu HTML (optionnel)
        # Returns:
        #     bool: True si envoyé, False sinon
        # """
        try:
            # Récupérer les paramètres SMTP depuis .env
            smtp_server = os.getenv('SMTP_SERVER', 'smtp.gmail.com')
            smtp_port = int(os.getenv('SMTP_PORT', 587))
            smtp_username = os.getenv('SMTP_USERNAME')
            smtp_password = os.getenv('SMTP_PASSWORD')
            
            # Vérifier que les paramètres sont définis
            if not smtp_username or not smtp_password:
                print("Paramètres SMTP non configurés dans .env")
                return False
            
            # Créer le message
            msg = MIMEMultipart('alternative')
            msg['Subject'] = subject
            msg['From'] = smtp_username
            msg['To'] = to_email
            
            # Ajouter le contenu texte
            text_part = MIMEText(body, 'plain')
            msg.attach(text_part)
            
            # Ajouter le contenu HTML si fourni
            if html_body:
                html_part = MIMEText(html_body, 'html')
                msg.attach(html_part)
            
            # Envoyer l'email
            with smtplib.SMTP(smtp_server, smtp_port) as server:
                server.starttls()
                server.login(smtp_username, smtp_password)
                server.send_message(msg)
            
            return True
            
        except Exception as e:
            print(f"Erreur lors de l'envoi de l'email: {str(e)}")
            return False
    
    @staticmethod
    def send_task_assignment_notification(user_email, user_name, task_name):
        # """
        # Envoie une notification quand une tâche est assignée
        # """
        subject = f"Nouvelle tâche assignée: {task_name}"
        body = f"Bonjour {user_name},\n\nUne nouvelle tâche vous a été assignée: {task_name}\n\nConnectez-vous à SmartCollab pour plus de détails."
        html_body = f"""
        <html>
            <body>
                <h2>Nouvelle tâche assignée</h2>
                <p>Bonjour {user_name},</p>
                <p>Une nouvelle tâche vous a été assignée: <strong>{task_name}</strong></p>
                <p>Connectez-vous à SmartCollab pour plus de détails.</p>
            </body>
        </html>
        """
        return EmailService.send_email(user_email, subject, body, html_body)
    