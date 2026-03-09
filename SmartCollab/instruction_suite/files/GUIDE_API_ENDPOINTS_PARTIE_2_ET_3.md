# 🧪 TESTS POSTMAN ET FONCTIONNEMENT FRONTEND
## Guide pratique de tests + Flow Frontend complet

---

# PARTIE 2: COMMENT TESTER AVEC POSTMAN

## 📝 ÉTAPE 1: Configuration initiale de Postman

### 1. Créer une Collection

1. Ouvrir Postman
2. Cliquer sur "New" → "Collection"
3. Nommer: "SmartCollab API"
4. Sauvegarder

### 2. Configurer les Variables d'environnement

1. Cliquer sur "Environments" (en haut à droite)
2. Cliquer sur "+" pour créer un nouvel environnement
3. Nommer: "SmartCollab Local"
4. Ajouter les variables:

```
Variable: base_url
Initial Value: http://localhost:5000/api
Current Value: http://localhost:5000/api

Variable: token
Initial Value: (vide)
Current Value: (vide)
```

5. Sauvegarder

### 3. Sélectionner l'environnement

En haut à droite, sélectionner "SmartCollab Local" dans le dropdown

---

## 🔐 ÉTAPE 2: Tester l'authentification (CRUCIAL)

### Test 1: Inscription (Register)

**1. Créer une nouvelle requête:**
- Méthode: `POST`
- URL: `{{base_url}}/auth/register`

**2. Headers:**
```
Key: Content-Type
Value: application/json
```

**3. Body (sélectionner "raw" et "JSON"):**
```json
{
  "full_name": "Test User",
  "email": "test@example.com",
  "phone_number": "+237690000000",
  "password": "Test123456",
  "primary_skill": "Python",
  "primary_skill_mastery_score": 7,
  "primary_skill_experience_months": 18,
  "weekly_sprint_available_hours": 35,
  "work_commitment_score": 8
}
```

**4. Cliquer sur "Send"**

**Résultat attendu:** Status 201 Created

---

### Test 2: Connexion (Login) - TRÈS IMPORTANT

**1. Créer une nouvelle requête:**
- Méthode: `POST`
- URL: `{{base_url}}/auth/login`

**2. Headers:**
```
Key: Content-Type
Value: application/json
```

**3. Body:**
```json
{
  "email": "test@example.com",
  "password": "Test123456"
}
```

**4. Onglet "Tests" (pour sauvegarder le token automatiquement):**

Copier ce script dans l'onglet "Tests":

```javascript
// Vérifier que la réponse est OK
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Extraire le token de la réponse
var jsonData = pm.response.json();

// Sauvegarder le token dans les variables d'environnement
if (jsonData.access_token) {
    pm.environment.set("token", jsonData.access_token);
    console.log("Token saved: " + jsonData.access_token);
}

// Tester que le token existe
pm.test("Access token exists", function () {
    pm.expect(jsonData.access_token).to.exist;
});
```

**5. Cliquer sur "Send"**

**Résultat:** Le token est automatiquement sauvegardé dans vos variables!

---

## 🔑 ÉTAPE 3: Configurer l'authentification pour les autres requêtes

**Pour TOUTES les autres requêtes (sauf register et login):**

### Méthode 1: Manuellement pour chaque requête

Dans l'onglet "Headers", ajouter:
```
Key: Authorization
Value: Bearer {{token}}
```

### Méthode 2: Configuration au niveau de la Collection (RECOMMANDÉ)

1. Cliquer sur votre collection "SmartCollab API"
2. Aller dans "Authorization"
3. Type: `Bearer Token`
4. Token: `{{token}}`
5. Sauvegarder

Toutes les requêtes de la collection hériteront automatiquement de ce header!

---

## 🧪 ÉTAPE 4: Tester les endpoints principaux

### Test 3: Obtenir l'utilisateur connecté

**Requête:**
- Méthode: `GET`
- URL: `{{base_url}}/auth/me`
- Authorization: Héritée de la collection

**Cliquer sur "Send"**

**Résultat attendu:**
```json
{
  "user_id": 1,
  "full_name": "Test User",
  "email": "test@example.com",
  ...
}
```

---

### Test 4: Créer un projet

**Requête:**
- Méthode: `POST`
- URL: `{{base_url}}/projects`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "project_name": "Test Project",
  "project_start_date": "2024-03-01",
  "client_deadline": "2024-08-31"
}
```

**Tests (onglet "Tests"):**
```javascript
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

var jsonData = pm.response.json();
pm.environment.set("project_id", jsonData.project.project_id);
```

**Cliquer sur "Send"**

---

### Test 5: Obtenir tous les projets

**Requête:**
- Méthode: `GET`
- URL: `{{base_url}}/projects`

**Cliquer sur "Send"**

---

### Test 6: Créer un sprint

**Requête:**
- Méthode: `POST`
- URL: `{{base_url}}/sprints`

**Body:**
```json
{
  "sprint_name": "Sprint 1",
  "sprint_start_date": "2024-03-01",
  "sprint_end_date": "2024-03-14",
  "project_id": 1
}
```

**Tests:**
```javascript
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

var jsonData = pm.response.json();
pm.environment.set("sprint_id", jsonData.sprint.sprint_id);
```

---

### Test 7: Créer une tâche (avec ML)

**Requête:**
- Méthode: `POST`
- URL: `{{base_url}}/tasks`

**Body:**
```json
{
  "task_name": "User Login Feature",
  "task_type": "Feature",
  "task_priority": 5,
  "task_complexity": 4,
  "estimated_time_hours": 8,
  "task_description": "Implement user login with JWT",
  "sprint_id": 1,
  "project_id": 1,
  "user_id": 1
}
```

**IMPORTANT:** Observez la réponse! Elle contiendra `ml_risk_score` et `ml_prediction`.

**Tests:**
```javascript
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

pm.test("ML prediction exists", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.ml_prediction).to.exist;
    pm.expect(jsonData.task.ml_risk_score).to.exist;
});
```

---

### Test 8: Prédiction ML manuelle

**Requête:**
- Méthode: `POST`
- URL: `{{base_url}}/ml/predict`

**Body:**
```json
{
  "task_complexity": 7,
  "developer_experience_with_task": 5,
  "task_priority": 5,
  "estimated_time_hours": 20,
  "primary_skill_mastery_score": 6,
  "weekly_sprint_available_hours": 30
}
```

**Observez:** Le `risk_score` sera plus élevé car c'est une tâche complexe avec peu d'expérience!

---

## 📊 ÉTAPE 5: Tests avancés

### Test avec paramètres de requête (Query Parameters)

**Exemple: Filtrer les tâches par statut**

**Requête:**
- Méthode: `GET`
- URL: `{{base_url}}/tasks?status=In Progress&project_id=1`

### Test de mise à jour

**Exemple: Changer le statut d'une tâche**

**Requête:**
- Méthode: `PATCH`
- URL: `{{base_url}}/tasks/1/status`

**Body:**
```json
{
  "task_status": "Done"
}
```

### Test de suppression

**Requête:**
- Méthode: `DELETE`
- URL: `{{base_url}}/projects/1`

---

## 🔄 ÉTAPE 6: Créer une suite de tests automatisée

### Collection Runner (pour tester tout en une fois)

1. Cliquer sur votre collection "SmartCollab API"
2. Cliquer sur "Run"
3. Organiser les requêtes dans cet ordre:
   - Register
   - Login
   - Get User
   - Create Project
   - Create Sprint
   - Create Task
   - Get Tasks
   - Update Task Status
4. Cliquer sur "Run SmartCollab API"

Postman exécutera toutes les requêtes automatiquement!

---

## 🐛 ÉTAPE 7: Déboguer les erreurs courantes

### Erreur 401 Unauthorized

**Cause:** Token expiré ou invalide

**Solution:**
1. Refaire le login (Test 2)
2. Vérifier que `{{token}}` est bien défini
3. Vérifier l'onglet "Authorization" de la collection

### Erreur 400 Bad Request

**Cause:** Données invalides dans le body

**Solution:**
1. Vérifier le format JSON
2. Vérifier les champs requis
3. Vérifier les types de données (string, number, date)

### Erreur 404 Not Found

**Cause:** URL incorrecte ou ressource inexistante

**Solution:**
1. Vérifier l'URL
2. Vérifier que l'ID existe (ex: project_id, task_id)

### Erreur 500 Internal Server Error

**Cause:** Erreur côté serveur

**Solution:**
1. Vérifier les logs du backend
2. Vérifier que le backend est bien démarré
3. Vérifier que la base de données est accessible

---

## 💾 ÉTAPE 8: Sauvegarder et partager

### Exporter la collection

1. Clic droit sur "SmartCollab API"
2. "Export"
3. Choisir "Collection v2.1"
4. Sauvegarder le fichier JSON

### Importer sur un autre ordinateur

1. "Import"
2. Sélectionner le fichier JSON
3. Toutes vos requêtes sont là!

---

# PARTIE 3: FONCTIONNEMENT DU FRONTEND APRÈS AUTHENTIFICATION

## 🎯 Vue d'ensemble du flow frontend

```
1. Utilisateur ouvre l'app (http://localhost:3000)
   ↓
2. HomePage s'affiche (non authentifié)
   ↓
3. Clic sur "Se connecter"
   ↓
4. LoginPage s'affiche
   ↓
5. Soumission du formulaire
   ↓
6. Redux dispatch loginUser()
   ↓
7. authService.login() appelle POST /api/auth/login
   ↓
8. Backend répond avec token + user
   ↓
9. Redux sauvegarde token et user dans le state
   ↓
10. Token sauvegardé dans localStorage
   ↓
11. useEffect détecte isAuthenticated = true
   ↓
12. Redirection vers /dashboard
   ↓
13. DashboardPage charge les données
```

---

## 🔐 AUTHENTIFICATION: Code détaillé

### 1. LoginPage → LoginForm

**Fichier:** `src/pages/LoginPage.jsx`
```jsx
import LoginForm from '../components/auth/LoginForm';

const LoginPage = () => {
  return <LoginForm />;
};
```

### 2. LoginForm soumission

**Fichier:** `src/components/auth/LoginForm.jsx`

**Flow:**
```jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  
  // 1. Validation locale
  if (!validate()) return;
  
  // 2. Dispatch Redux action
  await dispatch(loginUser({
    email: formData.email,
    password: formData.password
  })).unwrap();
  
  // 3. Redirection automatique via useEffect
};
```

### 3. Redux authSlice

**Fichier:** `src/store/authSlice.js`

```javascript
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      // 1. Appel API
      const response = await authService.login(credentials);
      
      // 2. Sauvegarder le token dans localStorage
      localStorage.setItem('token', response.access_token);
      
      // 3. Retourner les données
      return response;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);
```

**Reducers:**
```javascript
.addCase(loginUser.fulfilled, (state, action) => {
  state.loading = false;
  state.isAuthenticated = true;
  state.user = action.payload.user;
  state.token = action.payload.access_token;
  state.error = null;
})
```

### 4. authService.login()

**Fichier:** `src/services/authService.js`

```javascript
const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data; // { access_token, user }
};
```

### 5. Axios interceptor (automatique)

**Fichier:** `src/services/api.js`

```javascript
// Ajouter le token à TOUTES les requêtes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

---

## 📊 DASHBOARD: Chargement des données

### 1. DashboardPage se monte

**Fichier:** `src/pages/DashboardPage.jsx`

```jsx
const DashboardPage = () => {
  const dispatch = useDispatch();
  
  // 1. Charger les projets au montage
  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);
  
  // 2. Récupérer les données depuis Redux
  const { projects } = useSelector(state => state.projects);
  const { tasks } = useSelector(state => state.tasks);
  
  // 3. Afficher les statistiques
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.task_status === 'Done').length;
  
  return (
    <div>
      <StatsCard title="Projets" value={projects.length} />
      <StatsCard title="Tâches complétées" value={completedTasks} />
      {/* ... */}
    </div>
  );
};
```

### 2. Redux fetchProjects

**Fichier:** `src/store/projectSlice.js`

```javascript
export const fetchProjects = createAsyncThunk(
  'projects/fetchProjects',
  async (_, { rejectWithValue }) => {
    try {
      const response = await projectService.getAllProjects();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);
```

### 3. projectService appelle l'API

**Fichier:** `src/services/projectService.js`

```javascript
const getAllProjects = async () => {
  // Axios ajoute automatiquement le token via l'interceptor
  return await api.get('/projects');
};
```

---

## 🔄 FLOW COMPLET: Créer une tâche

### 1. User clique "Nouvelle tâche"

**Composant:** `TaskList.jsx`

```jsx
const [showForm, setShowForm] = useState(false);

<button onClick={() => setShowForm(true)}>
  Nouvelle tâche
</button>

{showForm && (
  <TaskForm isOpen={showForm} onClose={() => setShowForm(false)} />
)}
```

### 2. TaskForm s'affiche dans un Modal

**Composant:** `TaskForm.jsx`

```jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  
  // 1. Validation
  if (!validate()) return;
  
  // 2. Dispatch Redux
  await dispatch(createTask(formData)).unwrap();
  
  // 3. Fermer le modal
  onClose();
};
```

### 3. Redux createTask

**Fichier:** `src/store/taskSlice.js`

```javascript
export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (taskData, { rejectWithValue }) => {
    try {
      const response = await taskService.createTask(taskData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);
```

**Reducer:**
```javascript
.addCase(createTask.fulfilled, (state, action) => {
  state.loading = false;
  state.tasks.push(action.payload.task); // Ajouter la nouvelle tâche
  state.error = null;
})
```

### 4. Backend répond avec ML prediction

**Réponse du backend:**
```json
{
  "task": {
    "task_id": 15,
    "task_name": "New Feature",
    "ml_risk_score": 0.65,
    ...
  },
  "ml_prediction": {
    "risk_score": 0.65,
    "risk_level": "MEDIUM"
  }
}
```

### 5. Affichage dans l'UI

**Composant:** `TaskCard.jsx`

```jsx
<TaskCard task={task}>
  {/* Affiche le badge de risque ML */}
  {task.ml_risk_score && (
    <AIRiskBadge riskScore={task.ml_risk_score} />
  )}
</TaskCard>
```

---

## 🔍 APPELS API MANQUANTS DANS LE FRONTEND

### ❌ API calls NON implémentés

Voici les appels API que vous devez ajouter:

### 1. **Membres de projet** (3 endpoints manquants)

**À ajouter dans `src/services/projectService.js`:**

```javascript
// Obtenir les membres d'un projet
const getProjectMembers = async (projectId) => {
  return await api.get(`/projects/${projectId}/members`);
};

// Ajouter un membre au projet
const addProjectMember = async (projectId, userId) => {
  return await api.post(`/projects/${projectId}/members`, { user_id: userId });
};

// Retirer un membre du projet
const removeProjectMember = async (projectId, userId) => {
  return await api.delete(`/projects/${projectId}/members/${userId}`);
};

export default {
  // ... autres fonctions existantes
  getProjectMembers,
  addProjectMember,
  removeProjectMember
};
```

**À ajouter dans `src/store/projectSlice.js`:**

```javascript
// Actions async
export const fetchProjectMembers = createAsyncThunk(
  'projects/fetchProjectMembers',
  async (projectId, { rejectWithValue }) => {
    try {
      const response = await projectService.getProjectMembers(projectId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const addMemberToProject = createAsyncThunk(
  'projects/addMember',
  async ({ projectId, userId }, { rejectWithValue }) => {
    try {
      const response = await projectService.addProjectMember(projectId, userId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const removeMemberFromProject = createAsyncThunk(
  'projects/removeMember',
  async ({ projectId, userId }, { rejectWithValue }) => {
    try {
      await projectService.removeProjectMember(projectId, userId);
      return { projectId, userId };
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Ajouter dans l'initialState
const initialState = {
  projects: [],
  currentProject: null,
  currentProjectMembers: [], // NOUVEAU
  loading: false,
  error: null
};

// Ajouter dans extraReducers
.addCase(fetchProjectMembers.fulfilled, (state, action) => {
  state.loading = false;
  state.currentProjectMembers = action.payload.members;
})
.addCase(addMemberToProject.fulfilled, (state, action) => {
  state.currentProjectMembers.push(action.payload.member);
})
.addCase(removeMemberFromProject.fulfilled, (state, action) => {
  state.currentProjectMembers = state.currentProjectMembers.filter(
    m => m.user_id !== action.payload.userId
  );
})
```

**Utiliser dans `ProjectMembers.jsx`:**

```jsx
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjectMembers, addMemberToProject } from '../../store/projectSlice';

const ProjectMembers = ({ projectId }) => {
  const dispatch = useDispatch();
  const { currentProjectMembers } = useSelector(state => state.projects);
  
  useEffect(() => {
    dispatch(fetchProjectMembers(projectId));
  }, [projectId, dispatch]);
  
  const handleAddMember = (userId) => {
    dispatch(addMemberToProject({ projectId, userId }));
  };
  
  return (
    <div>
      {currentProjectMembers.map(member => (
        <MemberCard key={member.user_id} member={member} />
      ))}
    </div>
  );
};
```

---

### 2. **Commentaires de tâche** (2 endpoints manquants)

**À ajouter dans `src/services/taskService.js`:**

```javascript
// Obtenir les commentaires d'une tâche
const getTaskComments = async (taskId) => {
  return await api.get(`/tasks/${taskId}/comments`);
};

// Ajouter un commentaire
const addTaskComment = async (taskId, commentText) => {
  return await api.post(`/tasks/${taskId}/comments`, { comment_text: commentText });
};

export default {
  // ... autres fonctions
  getTaskComments,
  addTaskComment
};
```

**À ajouter dans `src/store/taskSlice.js`:**

```javascript
export const fetchTaskComments = createAsyncThunk(
  'tasks/fetchComments',
  async (taskId, { rejectWithValue }) => {
    try {
      const response = await taskService.getTaskComments(taskId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const createTaskComment = createAsyncThunk(
  'tasks/createComment',
  async ({ taskId, commentText }, { rejectWithValue }) => {
    try {
      const response = await taskService.addTaskComment(taskId, commentText);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Dans initialState
const initialState = {
  tasks: [],
  currentTask: null,
  currentTaskComments: [], // NOUVEAU
  filters: { status: null, priority: null, assignee: null },
  loading: false,
  error: null
};

// Dans extraReducers
.addCase(fetchTaskComments.fulfilled, (state, action) => {
  state.currentTaskComments = action.payload.comments;
})
.addCase(createTaskComment.fulfilled, (state, action) => {
  state.currentTaskComments.push(action.payload.comment);
})
```

---

### 3. **Tâches par sprint** (1 endpoint manquant)

**À ajouter dans `src/services/sprintService.js`:**

```javascript
const getSprintTasks = async (sprintId) => {
  return await api.get(`/sprints/${sprintId}/tasks`);
};

export default {
  // ... autres fonctions
  getSprintTasks
};
```

---

### 4. **Mise à jour du statut de tâche** (endpoint PATCH)

**À ajouter dans `src/services/taskService.js`:**

```javascript
const updateTaskStatus = async (taskId, status) => {
  return await api.patch(`/tasks/${taskId}/status`, { task_status: status });
};

export default {
  // ... autres fonctions
  updateTaskStatus
};
```

**À ajouter dans `src/store/taskSlice.js`:**

```javascript
export const changeTaskStatus = createAsyncThunk(
  'tasks/changeStatus',
  async ({ taskId, status }, { rejectWithValue }) => {
    try {
      const response = await taskService.updateTaskStatus(taskId, status);
      return { taskId, status };
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Dans extraReducers
.addCase(changeTaskStatus.fulfilled, (state, action) => {
  const task = state.tasks.find(t => t.task_id === action.payload.taskId);
  if (task) {
    task.task_status = action.payload.status;
  }
})
```

**Utiliser dans `TaskKanban.jsx`:**

```jsx
const handleStatusChange = (taskId, newStatus) => {
  dispatch(changeTaskStatus({ taskId, status: newStatus }));
};
```

---

## ✅ CHECKLIST DES API CALLS

### Déjà implémentés ✅
- [x] Auth: register, login, logout, me
- [x] Users: getAll, getById, update, delete
- [x] Projects: getAll, getById, create, update, delete
- [x] Sprints: getAll, getById, create, update, delete
- [x] Tasks: getAll, getById, create, update, delete
- [x] ML: predict, modelInfo

### À implémenter ⚠️
- [ ] Projects: getMembers, addMember, removeMember
- [ ] Tasks: getComments, addComment
- [ ] Tasks: updateStatus (PATCH)
- [ ] Sprints: getTasks
- [ ] Users: getTasks (optionnel)

---

**Voulez-vous que je vous fournisse le code complet de tous ces services et slices manquants dans un document séparé?**
