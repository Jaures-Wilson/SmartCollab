# """
# Fonctions de validation des données
# """

import re
from datetime import datetime

def is_valid_email(email):
    # """
    # Vérifie qu'un email est valide
    # Returns: bool
    # """
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def is_valid_phone(phone):
    # """
    # Vérifie qu'un numéro de téléphone est valide (format international)
    # Returns: bool
    # """
    pattern = r'^\+?[1-9]\d{1,14}$'
    return re.match(pattern, phone) is not None

def is_valid_password(password):
    # """
    # Vérifie qu'un mot de passe est valide
    # Critères: min 8 caractères, 1 majuscule, 1 minuscule, 1 chiffre
    # Returns: tuple (bool, str) - (valide, message)
    # """
    if len(password) < 8:
        return False, "Le mot de passe doit contenir au moins 8 caractères"
    
    if not re.search(r'[A-Z]', password):
        return False, "Le mot de passe doit contenir au moins une majuscule"
    
    if not re.search(r'[a-z]', password):
        return False, "Le mot de passe doit contenir au moins une minuscule"
    
    if not re.search(r'\d', password):
        return False, "Le mot de passe doit contenir au moins un chiffre"
    
    return True, "Mot de passe valide"

def is_valid_date_format(date_string):
    # """
    # Vérifie qu'une date est au format YYYY-MM-DD
    # Returns: bool
    # """
    try:
        datetime.strptime(date_string, '%Y-%m-%d')
        return True
    except ValueError:
        return False

def is_future_date(date_string):
    # """
    # Vérifie qu'une date est dans le futur
    # Returns: bool
    # """
    try:
        date = datetime.strptime(date_string, '%Y-%m-%d').date()
        return date > datetime.now().date()
    except ValueError:
        return False