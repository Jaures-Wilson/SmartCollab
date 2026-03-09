# """
# Fonctions utilitaires diverses
# """

from datetime import datetime, timedelta

def calculate_success_rate(completed_tasks, late_tasks):
    # """
    # Calcule le taux de succès (tâches à l'heure / total)
    # Returns: float (pourcentage)
    # """
    total = completed_tasks + late_tasks
    if total == 0:
        return 100.0
    
    return (completed_tasks / total) * 100

def calculate_days_between(start_date, end_date):
    # """
    # Calcule le nombre de jours entre deux dates
    # Args:
    #     start_date: date de début (date object)
    #     end_date: date de fin (date object)
    # Returns: int (nombre de jours)
    # """
    if not start_date or not end_date:
        return 0
    
    delta = end_date - start_date
    return delta.days

def format_datetime(dt):
    # """
    # Formate une datetime en ISO 8601
    # Returns: str
    # """
    if not dt:
        return None
    
    return dt.isoformat()

def parse_filters(request_args):
    # """
    # Parse les query parameters pour les filtres
    # Args:
    #     request_args: request.args de Flask
    # Returns: dict de filtres
    # """
    filters = {}
    
    # Statut
    if 'status' in request_args:
        filters['task_status'] = request_args.get('status')
    
    # Priorité
    if 'priority' in request_args:
        filters['task_priority'] = int(request_args.get('priority'))
    
    # Type
    if 'type' in request_args:
        filters['task_type'] = request_args.get('type')
    
    # Utilisateur assigné
    if 'user_id' in request_args:
        filters['user_id'] = int(request_args.get('user_id'))
    
    return filters

def get_date_range(period='week'):
    # """
    # Retourne un range de dates selon la période
    # Args:
    #     period: 'week', 'month', 'year'
    # Returns: tuple (start_date, end_date)
    # """
    end_date = datetime.now()
    
    if period == 'week':
        start_date = end_date - timedelta(days=7)
    elif period == 'month':
        start_date = end_date - timedelta(days=30)
    elif period == 'year':
        start_date = end_date - timedelta(days=365)
    else:
        start_date = end_date - timedelta(days=7)
    
    return start_date, end_date