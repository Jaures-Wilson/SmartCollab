# GUIDE IMPLEMENTATION - PARTIE 4
## Prompts détaillés pour les fichiers 71-121 (Frontend complet)

---

## Fichier 71/115: frontend/src/store/uiSlice.js

**Chemin:** `frontend/src/store/uiSlice.js`

**Prompt pour IA:**
```
Créer un fichier uiSlice.js dans le dossier frontend/src/store.
Ce fichier gère l'état de l'interface utilisateur (notifications, modals, loading).

Contenu exact à écrire:

/**
 * Slice Redux pour l'UI
 */

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [],
  showModal: false,
  modalContent: null,
  globalLoading: false,
  sidebarOpen: true
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showNotification: (state, action) => {
      state.notifications.push({
        id: Date.now(),
        message: action.payload.message,
        type: action.payload.type || 'info',
        duration: action.payload.duration || 3000
      });
    },
    hideNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        n => n.id !== action.payload
      );
    },
    openModal: (state, action) => {
      state.showModal = true;
      state.modalContent = action.payload;
    },
    closeModal: (state) => {
      state.showModal = false;
      state.modalContent = null;
    },
    setGlobalLoading: (state, action) => {
      state.globalLoading = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    }
  }
});

export const {
  showNotification,
  hideNotification,
  openModal,
  closeModal,
  setGlobalLoading,
  toggleSidebar
} = uiSlice.actions;

export default uiSlice.reducer;

Explications:
- notifications: array de notifications à afficher
- showModal/closeModal: gestion des modals
- globalLoading: indicateur de chargement global
- Date.now(): génère un ID unique
```

---

## Fichier 72/115: frontend/src/utils/constants.js

**Chemin:** `frontend/src/utils/constants.js`

**Prompt pour IA:**
```
Créer un fichier constants.js dans le dossier frontend/src/utils.
Ce fichier contient toutes les constantes du frontend.

Contenu exact à écrire:

/**
 * Constantes de l'application frontend
 */

// URL de l'API
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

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

Explications:
- export const: exporte la constante pour import ailleurs
- Couleurs en hexadécimal pour l'UI
- Structures avec value/label pour les selects
```

---

## Fichier 73/115: frontend/src/utils/helpers.js

**Chemin:** `frontend/src/utils/helpers.js`

**Prompt pour IA:**
```
Créer un fichier helpers.js dans le dossier frontend/src/utils.
Ce fichier contient des fonctions utilitaires diverses.

Contenu exact à écrire:

/**
 * Fonctions utilitaires
 */

/**
 * Formate une date au format français
 * @param {string|Date} date
 * @returns {string}
 */
export const formatDate = (date) => {
  if (!date) return '-';
  const d = new Date(date);
  return d.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Formate une date au format court
 * @param {string|Date} date
 * @returns {string}
 */
export const formatDateShort = (date) => {
  if (!date) return '-';
  const d = new Date(date);
  return d.toLocaleDateString('fr-FR');
};

/**
 * Calcule le nombre de jours entre deux dates
 * @param {string|Date} start
 * @param {string|Date} end
 * @returns {number}
 */
export const calculateDuration = (start, end) => {
  if (!start || !end) return 0;
  const d1 = new Date(start);
  const d2 = new Date(end);
  const diffTime = Math.abs(d2 - d1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

/**
 * Retourne la couleur selon le niveau de risque
 * @param {number} score
 * @returns {string}
 */
export const getRiskColor = (score) => {
  if (score < 0.3) return '#10b981'; // vert
  if (score < 0.6) return '#f59e0b'; // orange
  return '#ef4444'; // rouge
};

/**
 * Retourne le label selon le niveau de risque
 * @param {number} score
 * @returns {string}
 */
export const getRiskLabel = (score) => {
  if (score < 0.3) return 'Risque faible';
  if (score < 0.6) return 'Risque moyen';
  return 'Risque élevé';
};

/**
 * Tronque un texte et ajoute "..."
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export const truncate = (text, maxLength = 50) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Calcule le pourcentage de progression
 * @param {number} completed
 * @param {number} total
 * @returns {number}
 */
export const calculateProgress = (completed, total) => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

Explications:
- toLocaleDateString: formate une date selon la locale
- Math.ceil: arrondi au supérieur
- Math.round: arrondi au plus proche
- substring: extrait une partie d'une string
```

---

## Fichier 74/115: frontend/src/utils/validators.js

**Chemin:** `frontend/src/utils/validators.js`

**Prompt pour IA:**
```
Créer un fichier validators.js dans le dossier frontend/src/utils.
Ce fichier contient des fonctions de validation.

Contenu exact à écrire:

/**
 * Fonctions de validation
 */

/**
 * Valide un email
 * @param {string} email
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Valide un mot de passe
 * @param {string} password
 * @returns {object} {valid: boolean, errors: string[]}
 */
export const validatePassword = (password) => {
  const errors = [];
  
  if (password.length < 8) {
    errors.push('Au moins 8 caractères');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Au moins une majuscule');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('Au moins un chiffre');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};

/**
 * Valide qu'une date est au format YYYY-MM-DD
 * @param {string} dateString
 * @returns {boolean}
 */
export const isValidDate = (dateString) => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) return false;
  
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};

/**
 * Valide qu'une date est dans le futur
 * @param {string} dateString
 * @returns {boolean}
 */
export const isFutureDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date > today;
};

/**
 * Valide qu'un nombre est dans une plage
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {boolean}
 */
export const isInRange = (value, min, max) => {
  return value >= min && value <= max;
};

Explications:
- regex.test(string): teste si la string correspond au regex
- instanceof: vérifie le type d'un objet
- isNaN: vérifie si c'est NaN (Not a Number)
```

---

## Fichier 75/115: frontend/src/utils/formatters.js

**Chemin:** `frontend/src/utils/formatters.js`

**Prompt pour IA:**
```
Créer un fichier formatters.js dans le dossier frontend/src/utils.
Ce fichier contient des fonctions de formatage.

Contenu exact à écrire:

/**
 * Fonctions de formatage
 */

/**
 * Formate un nombre en pourcentage
 * @param {number} value
 * @param {number} decimals
 * @returns {string}
 */
export const formatPercentage = (value, decimals = 0) => {
  return `${(value * 100).toFixed(decimals)}%`;
};

/**
 * Formate une durée en heures
 * @param {number} hours
 * @returns {string}
 */
export const formatHours = (hours) => {
  if (hours < 1) {
    return `${Math.round(hours * 60)} min`;
  }
  return `${hours.toFixed(1)} h`;
};

/**
 * Formate une date ISO en format relatif (il y a X jours)
 * @param {string|Date} date
 * @returns {string}
 */
export const formatRelativeTime = (date) => {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now - d;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return "Aujourd'hui";
  if (diffDays === 1) return 'Hier';
  if (diffDays < 7) return `Il y a ${diffDays} jours`;
  if (diffDays < 30) return `Il y a ${Math.floor(diffDays / 7)} semaines`;
  if (diffDays < 365) return `Il y a ${Math.floor(diffDays / 30)} mois`;
  return `Il y a ${Math.floor(diffDays / 365)} ans`;
};

/**
 * Formate un nom de fichier
 * @param {string} filename
 * @param {number} maxLength
 * @returns {string}
 */
export const formatFilename = (filename, maxLength = 30) => {
  if (filename.length <= maxLength) return filename;
  
  const extension = filename.split('.').pop();
  const nameWithoutExt = filename.substring(0, filename.lastIndexOf('.'));
  const truncated = nameWithoutExt.substring(0, maxLength - extension.length - 4);
  
  return `${truncated}...${extension}`;
};

Explications:
- toFixed(n): arrondit à n décimales
- Math.floor: arrondit au inférieur
- split('.').pop(): récupère l'extension du fichier
```

---

## PROMPTS POUR LES COMPOSANTS (76-121)

Pour tous les composants React suivants, utilisez ce template de base:

```jsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const NomDuComposant = (props) => {
  // États locaux
  const [loading, setLoading] = useState(false);
  
  // Redux
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Sélecteurs
  const data = useSelector(state => state.nomDuSlice.data);
  
  // Effets
  useEffect(() => {
    // Logique au montage
  }, []);
  
  // Handlers
  const handleClick = () => {
    // Logique
  };
  
  return (
    <div className="composant">
      {/* JSX ici */}
    </div>
  );
};

export default NomDuComposant;
```

### Fichiers 76-83: Composants communs

**Navbar.jsx**: Barre de navigation responsive avec logo SmartCollab, liens (Dashboard, Projects, Tasks, Sprints), et menu utilisateur (dropdown avec Profile et Logout). Sur mobile, afficher un hamburger menu.

**Sidebar.jsx**: Barre latérale affichant les 5 derniers projets de l'utilisateur avec progression. Bouton "Nouveau projet" en haut. Collapsible sur mobile.

**LoadingSpinner.jsx**: Simple div avec une animation de rotation CSS. Centré sur la page.

**ErrorMessage.jsx**: Composant qui affiche un message d'erreur avec un fond rouge clair et une icône X.

**SuccessMessage.jsx**: Composant qui affiche un message de succès avec un fond vert clair et une icône check.

**Modal.jsx**: Composant modal générique avec backdrop noir semi-transparent. Props: isOpen, onClose, title, children. Ferme au clic sur backdrop.

**ConfirmDialog.jsx**: Modal de confirmation avec message, boutons Annuler et Confirmer. Props: isOpen, onClose, onConfirm, message.

### Fichiers 84-86: Auth

**LoginForm.jsx**: Formulaire avec inputs email et password, bouton "Se connecter". Dispatch loginUser au submit. Affiche les erreurs. Lien vers /register.

**RegisterForm.jsx**: Formulaire avec tous les champs (full_name, email, password, phone_number, etc.). Dispatch registerUser. Validation côté client.

**ProtectedRoute.jsx**: Wrapper qui vérifie isAuthenticated. Si false, <Navigate to="/login" />. Sinon, affiche children.

### Fichiers 87-91: Projects

**ProjectCard.jsx**: Carte stylisée affichant nom du projet, deadline, barre de progression (% tâches complétées). Cliquable (navigate vers /projects/:id).

**ProjectList.jsx**: Grid de ProjectCard. Bouton "Nouveau projet" qui ouvre le modal ProjectForm.

**ProjectForm.jsx**: Formulaire dans un modal. Inputs: project_name, project_start_date, client_deadline. Dispatch createProject ou updateProject selon le mode.

**ProjectDetails.jsx**: Vue détaillée avec tabs (Sprints, Tasks, Members, Stats). Affiche les infos du projet en haut.

**ProjectMembers.jsx**: Liste des membres avec avatar, nom, rôle. Bouton "Ajouter un membre".

### Fichiers 92-98: Tasks

**TaskCard.jsx**: Carte avec nom, statut (badge coloré), priorité, assigné (avatar + nom), badge AIRisk si présent.

**TaskList.jsx**: Liste filtrable de TaskCard. Props: tasks, filters.

**TaskForm.jsx**: Formulaire complexe pour créer/éditer une tâche. Tous les champs. Affiche la prédiction ML après création.

**TaskDetails.jsx**: Vue complète d'une tâche avec toutes les infos, commentaires, historique. Boutons Modifier/Supprimer.

**TaskKanban.jsx**: 3 colonnes (To Do, In Progress, Done). Drag & drop pour changer le statut. Utiliser une bibliothèque comme react-beautiful-dnd OU faire simple sans drag & drop.

**TaskFilters.jsx**: Selects pour filtrer par statut, priorité, assigné, type. Bouton "Réinitialiser".

**AIRiskBadge.jsx**: Badge coloré affichant le risque ML. Tooltip avec le score exact. Couleur selon RISK_LEVELS.

### Fichiers 99-102: Sprints

**SprintCard.jsx**: Carte avec nom du sprint, dates, nombre de tâches, progression.

**SprintList.jsx**: Liste de SprintCard. Bouton "Nouveau sprint".

**SprintForm.jsx**: Formulaire modal avec sprint_name, sprint_start_date, sprint_end_date, project_id (select).

**SprintTimeline.jsx**: Timeline horizontale montrant les sprints d'un projet. Chaque sprint est une barre colorée avec sa durée.

### Fichiers 103-106: Dashboard

**StatsCard.jsx**: Carte carrée avec grand chiffre, label, icône, couleur. Props: title, value, icon, color.

**PerformanceChart.jsx**: Graphique en ligne (recharts) montrant l'évolution des tâches complétées par semaine.

**RecentActivities.jsx**: Liste des 10 dernières activités (tâche créée, complétée, etc.). Format: "User X a créé la tâche Y - il y a 2 heures".

**TeamPerformance.jsx**: Graphique en barres montrant le nombre de tâches complétées par membre de l'équipe.

### Fichiers 107-117: Pages

**HomePage.jsx**: Page d'accueil avec titre "SmartCollab", description, boutons "Se connecter" et "S'inscrire".

**LoginPage.jsx**: Page centrée avec <LoginForm />.

**RegisterPage.jsx**: Page centrée avec <RegisterForm />.

**DashboardPage.jsx**: Grid de StatsCard (total projets, tâches, risque moyen). PerformanceChart et RecentActivities en dessous.

**ProjectsPage.jsx**: <ProjectList /> avec tous les projets de l'utilisateur.

**ProjectDetailPage.jsx**: <ProjectDetails /> avec le projet récupéré par ID depuis l'URL.

**TasksPage.jsx**: <TaskFilters /> en haut, <TaskKanban /> en dessous.

**SprintsPage.jsx**: <SprintList /> avec tous les sprints du projet sélectionné.

**ProfilePage.jsx**: Formulaire éditable avec les infos de l'utilisateur. Bouton "Sauvegarder" dispatch updateProfile.

**TeamPage.jsx**: Liste de tous les users avec filtre par compétence.

**NotFoundPage.jsx**: Simple page "404 - Page non trouvée" avec lien vers /dashboard.

### Fichiers 118-121: Config finale

**routes.js**:
```jsx
import { createBrowserRouter } from 'react-router-dom';
import ProtectedRoute from './components/auth/ProtectedRoute';
// Import toutes les pages...

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/dashboard', element: <ProtectedRoute><DashboardPage /></ProtectedRoute> },
  // etc...
  { path: '*', element: <NotFoundPage /> }
]);
```

**App.jsx**:
```jsx
import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { router } from './routes';
import store from './store';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
      <ToastContainer position="top-right" autoClose={3000} />
    </Provider>
  );
}

export default App;
```

**index.js**:
```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

**index.css**: Styles CSS de base (reset, couleurs, fonts, classes utilitaires).

---

## ✅ CHECKLIST FINALE

Après avoir créé tous les fichiers:

### Backend
- [ ] Installer les dépendances: `pip install -r requirements.txt`
- [ ] Lancer le serveur: `python run.py`
- [ ] Tester /api/auth/login avec Postman
- [ ] Vérifier que le modèle ML se charge

### Frontend
- [ ] Installer les dépendances: `npm install`
- [ ] Lancer l'app: `npm start`
- [ ] S'inscrire avec un nouveau compte
- [ ] Se connecter
- [ ] Créer un projet
- [ ] Créer un sprint
- [ ] Créer une tâche et voir la prédiction ML
- [ ] Tester la vue Kanban
- [ ] Vérifier le dashboard

**FIN DU GUIDE COMPLET! 🎉**
