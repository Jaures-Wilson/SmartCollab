#Point d'entrée de l'application Flask
#Usage: python run.py

import os
from app import create_app

# Créer l'application
app = create_app(os.getenv('FLASK_ENV', 'development'))

@app.route('/')
def home():
    return "Serveur Flask actif !"


if __name__ == '__main__':
    # Lancer le serveur de développement
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=app.config.get('DEBUG', True)
    )