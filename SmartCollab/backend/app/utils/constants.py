# """
# Constantes de l'application
# """

# Types de tâches
TASK_TYPES = [
    'Feature Development',
    'Bug Fixing',
    'Code Review',
    'Testing',
    'Documentation',
    'Refactoring',
    'Deployment',
    'Research'
]

# Statuts de tâches
TASK_STATUSES = [
    'To Do',
    'In Progress',
    'In Review',
    'Done',
    'Blocked'
]

# Étapes de tâches (pour Kanban)
TASK_STAGES = [
    'Backlog',
    'Sprint Planning',
    'In Development',
    'Code Review',
    'Testing',
    'Done'
]

# Niveaux de priorité
TASK_PRIORITIES = {
    1: 'Très basse',
    2: 'Basse',
    3: 'Moyenne',
    4: 'Haute',
    5: 'Critique'
}

# Rôles utilisateur
USER_ROLES = [
    'admin',
    'member'
]

# Rôles dans un projet
PROJECT_ROLES = [
    'Owner',
    'Scrum Master',
    'Developer',
    'Reviewer'
]

# Compétences techniques
TECHNICAL_SKILLS = [
    'Python',
    'JavaScript',
    'Java',
    'C++',
    'PHP',
    'Ruby',
    'Go',
    'React',
    'Angular',
    'Vue.js',
    'Django',
    'Flask',
    'Spring',
    'Node.js',
    'Docker',
    'Kubernetes',
    'AWS',
    'Azure',
    'MySQL',
    'PostgreSQL',
    'MongoDB',
    'Redis'
]

# Version du modèle ML
ML_MODEL_VERSION = '1.0'

# Seuils de risque ML
RISK_THRESHOLDS = {
    'low': 0.3,      # < 30% = risque faible
    'medium': 0.6,   # 30-60% = risque moyen
    'high': 1.0      # > 60% = risque élevé
}