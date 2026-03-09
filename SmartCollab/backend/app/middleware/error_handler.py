# """
# Gestionnaire d'erreurs global
# """

from flask import jsonify
from werkzeug.exceptions import HTTPException
import traceback

def register_error_handlers(app):
    # """
    # Enregistre les gestionnaires d'erreurs globaux
    # """
    
    @app.errorhandler(400)
    def bad_request(error):
        # """Erreur 400 - Requête invalide"""
        return jsonify({
            'error': 'Requête invalide',
            'message': str(error)
        }), 400
    
    @app.errorhandler(401)
    def unauthorized(error):
        # """Erreur 401 - Non authentifié"""
        return jsonify({
            'error': 'Authentification requise',
            'message': 'Token invalide ou manquant'
        }), 401
    
    @app.errorhandler(403)
    def forbidden(error):
        # """Erreur 403 - Accès interdit"""
        return jsonify({
            'error': 'Accès interdit',
            'message': str(error)
        }), 403
    
    @app.errorhandler(404)
    def not_found(error):
        # """Erreur 404 - Ressource introuvable"""
        return jsonify({
            'error': 'Ressource introuvable',
            'message': str(error)
        }), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        # """Erreur 500 - Erreur serveur"""
        # Log de l'erreur
        print(f"Erreur serveur: {str(error)}")
        print(traceback.format_exc())
        
        return jsonify({
            'error': 'Erreur serveur interne',
            'message': 'Une erreur est survenue'
        }), 500
    
    @app.errorhandler(Exception)
    def handle_exception(error):
        # """Gestionnaire d'erreurs génériques"""
        # Si c'est une HTTPException, utiliser son code
        if isinstance(error, HTTPException):
            return jsonify({
                'error': error.name,
                'message': error.description
            }), error.code
        
        # Sinon, erreur 500
        print(f"Exception non gérée: {str(error)}")
        print(traceback.format_exc())
        
        return jsonify({
            'error': 'Erreur serveur',
            'message': str(error)
        }), 500