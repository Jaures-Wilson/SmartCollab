/**
 * Constantes de l'application frontend
 */

// URL de l'API
// IMPORTANT: Utiliser import.meta.env au lieu de process.env
// Dans les applications modernes (Vite, Create React App v5+), process.env n'existe pas dans le navigateur.
// À la place, utiliser import.meta.env qui est l'API standard ES.
// Les variables d'environnement doivent commencer par VITE_ (ex: VITE_API_URL au lieu de REACT_APP_API_URL)
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Types de tâches
export const TASK_TYPES = [
  'Feature Development',
  'Bug Fixing',
  'Code Review',
  'Testing',
  'Documentation',
  'Refactoring',
  'Deployment',
  'Research'
];

// Statuts de tâches
export const TASK_STATUSES = [
  { value: 'To Do', label: 'À faire', color: '#6b7280' },
  { value: 'In Progress', label: 'En cours', color: '#3b82f6' },
  { value: 'In Review', label: 'En revue', color: '#8b5cf6' },
  { value: 'Done', label: 'Terminé', color: '#10b981' },
  { value: 'Blocked', label: 'Bloqué', color: '#ef4444' }
];

// Niveaux de priorité
export const TASK_PRIORITIES = [
  { value: 1, label: 'Très basse', color: '#d1d5db' },
  { value: 2, label: 'Basse', color: '#9ca3af' },
  { value: 3, label: 'Moyenne', color: '#f59e0b' },
  { value: 4, label: 'Haute', color: '#f97316' },
  { value: 5, label: 'Critique', color: '#ef4444' }
];

// Niveaux de risque ML
export const RISK_LEVELS = {
  low: { label: 'Faible', color: '#10b981', threshold: 0.3 },
  medium: { label: 'Moyen', color: '#f59e0b', threshold: 0.6 },
  high: { label: 'Élevé', color: '#ef4444', threshold: 1.0 }
};

// Compétences techniques
export const TECHNICAL_SKILLS = [
  'Python', 'JavaScript', 'Java', 'C++', 'PHP', 'Ruby', 'Go',
  'React', 'Angular', 'Vue.js', 'Django', 'Flask', 'Spring',
  'Node.js', 'Docker', 'Kubernetes', 'AWS', 'Azure',
  'MySQL', 'PostgreSQL', 'MongoDB', 'Redis'
];

// Rôles dans un projet
export const PROJECT_ROLES = [
  'Owner',
  'Scrum Master',
  'Developer',
  'Reviewer'
];
