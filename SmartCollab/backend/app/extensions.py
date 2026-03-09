# """
# Extensions Flask initialisées ici et utilisées dans create_app()
# """

from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from flask_migrate import Migrate
from flask_bcrypt import Bcrypt

# Initialiser les extensions (sans app pour l'instant)
db = SQLAlchemy()
jwt = JWTManager()
cors = CORS()
migrate = Migrate()
bcrypt = Bcrypt()

# Explications:
# - db: ORM pour interagir avec MySQL
# - jwt: gestion des tokens JWT pour l'authentification
# - cors: permet les requêtes depuis le frontend React
# - migrate: gestion des migrations de base de données
# - bcrypt: hashage sécurisé des mots de passe
# - Ces instances seront initialisées avec app dans create_app()