# """
# Limitation du taux de requêtes (Rate Limiting)
# """

from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

# Créer le limiteur
limiter = Limiter(
    key_func=get_remote_address,
    default_limits=["200 per day", "50 per hour"],
    storage_uri="memory://"
)

def configure_rate_limiter(app):
    # """
    # Configure le rate limiter pour l'application
    # """
    limiter.init_app(app)
    print("✅ Rate limiter configuré")
    
    return limiter

# Décorateurs de rate limiting personnalisés

def rate_limit_auth(func):
    # """
    # Rate limit pour les routes d'authentification (plus strict)
    # 10 requêtes par minute max
    # """
    return limiter.limit("10 per minute")(func)

def rate_limit_api(func):
    # """
    # Rate limit pour les routes API normales
    # 100 requêtes par minute max
    # """
    return limiter.limit("100 per minute")(func)