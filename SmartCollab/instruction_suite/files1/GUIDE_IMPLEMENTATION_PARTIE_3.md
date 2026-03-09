# GUIDE IMPLEMENTATION - PARTIE 3
## Services Frontend (suite) et Composants

---

## Fichier 61/115: frontend/src/services/projectService.js

**Chemin:** `frontend/src/services/projectService.js`

**Prompt pour IA:**
```
Créer un fichier projectService.js dans le dossier frontend/src/services.
Ce fichier gère toutes les requêtes API relatives aux projets.

Contenu exact à écrire:

/**
 * Service de gestion des projets
 */

import api from './api';

const projectService = {
  /**
   * Récupère tous les projets de l'utilisateur connecté
   * @returns {Promise<Array>}
   */
  getAllProjects: async () => {
    try {
      const response = await api.get('/projects');
      return response.data.projects || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère un projet par son ID
   * @param {number} projectId
   * @returns {Promise<Object>}
   */
  getProjectById: async (projectId) => {
    try {
      const response = await api.get(`/projects/${projectId}`);
      return response.data.project;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Crée un nouveau projet
   * @param {Object} projectData
   * @returns {Promise<Object>}
   */
  createProject: async (projectData) => {
    try {
      const response = await api.post('/projects', projectData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Met à jour un projet
   * @param {number} projectId
   * @param {Object} projectData
   * @returns {Promise<Object>}
   */
  updateProject: async (projectId, projectData) => {
    try {
      const response = await api.put(`/projects/${projectId}`, projectData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Supprime un projet
   * @param {number} projectId
   * @returns {Promise}
   */
  deleteProject: async (projectId) => {
    try {
      const response = await api.delete(`/projects/${projectId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default projectService;

Explications:
- api.get('/projects'): requête GET
- api.post('/projects', data): requête POST avec données
- api.put(`/projects/${id}`, data): requête PUT (mise à jour)
- api.delete(`/projects/${id}`): requête DELETE
- Template strings: `...${variable}...`
- response.data.projects || []: retourne [] si undefined
```

---

## Fichier 62/115: frontend/src/services/taskService.js

**Chemin:** `frontend/src/services/taskService.js`

**Prompt pour IA:**
```
Créer un fichier taskService.js dans le dossier frontend/src/services.
Ce fichier gère toutes les requêtes API relatives aux tâches.

Contenu exact à écrire:

/**
 * Service de gestion des tâches
 */

import api from './api';

const taskService = {
  /**
   * Récupère toutes les tâches d'un projet
   * @param {number} projectId
   * @returns {Promise<Array>}
   */
  getTasksByProject: async (projectId) => {
    try {
      const response = await api.get(`/tasks/project/${projectId}`);
      return response.data.tasks || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère une tâche par son ID
   * @param {number} taskId
   * @returns {Promise<Object>}
   */
  getTaskById: async (taskId) => {
    try {
      const response = await api.get(`/tasks/${taskId}`);
      return response.data.task;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Crée une nouvelle tâche
   * @param {Object} taskData
   * @returns {Promise<Object>}
   */
  createTask: async (taskData) => {
    try {
      const response = await api.post('/tasks', taskData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Met à jour une tâche
   * @param {number} taskId
   * @param {Object} taskData
   * @returns {Promise<Object>}
   */
  updateTask: async (taskId, taskData) => {
    try {
      const response = await api.put(`/tasks/${taskId}`, taskData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Change le statut d'une tâche
   * @param {number} taskId
   * @param {string} newStatus
   * @returns {Promise<Object>}
   */
  updateTaskStatus: async (taskId, newStatus) => {
    try {
      const response = await api.put(`/tasks/${taskId}`, {
        task_status: newStatus
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default taskService;

Explications:
- Similaire à projectService
- updateTaskStatus: helper pour changer juste le statut
```

---

## Fichier 63/115: frontend/src/services/sprintService.js

**Chemin:** `frontend/src/services/sprintService.js`

**Prompt pour IA:**
```
Créer un fichier sprintService.js dans le dossier frontend/src/services.
Ce fichier gère toutes les requêtes API relatives aux sprints.

Contenu exact à écrire:

/**
 * Service de gestion des sprints
 */

import api from './api';

const sprintService = {
  /**
   * Récupère tous les sprints d'un projet
   * @param {number} projectId
   * @returns {Promise<Array>}
   */
  getSprintsByProject: async (projectId) => {
    try {
      const response = await api.get(`/sprints/project/${projectId}`);
      return response.data.sprints || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère un sprint par son ID
   * @param {number} sprintId
   * @returns {Promise<Object>}
   */
  getSprintById: async (sprintId) => {
    try {
      const response = await api.get(`/sprints/${sprintId}`);
      return response.data.sprint;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Crée un nouveau sprint
   * @param {Object} sprintData
   * @returns {Promise<Object>}
   */
  createSprint: async (sprintData) => {
    try {
      const response = await api.post('/sprints', sprintData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Met à jour un sprint
   * @param {number} sprintId
   * @param {Object} sprintData
   * @returns {Promise<Object>}
   */
  updateSprint: async (sprintId, sprintData) => {
    try {
      const response = await api.put(`/sprints/${sprintId}`, sprintData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default sprintService;

Explications:
- Même pattern que projectService et taskService
```

---

## Fichier 64/115: frontend/src/services/userService.js

**Chemin:** `frontend/src/services/userService.js`

**Prompt pour IA:**
```
Créer un fichier userService.js dans le dossier frontend/src/services.
Ce fichier gère les requêtes API relatives aux utilisateurs.

Contenu exact à écrire:

/**
 * Service de gestion des utilisateurs
 */

import api from './api';

const userService = {
  /**
   * Récupère le profil de l'utilisateur connecté
   * @returns {Promise<Object>}
   */
  getCurrentUser: async () => {
    try {
      const response = await api.get('/users/me');
      return response.data.user;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Met à jour le profil de l'utilisateur
   * @param {Object} userData
   * @returns {Promise<Object>}
   */
  updateProfile: async (userData) => {
    try {
      const response = await api.put('/users/me', userData);
      
      // Mettre à jour localStorage aussi
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère tous les utilisateurs
   * @returns {Promise<Array>}
   */
  getAllUsers: async () => {
    try {
      const response = await api.get('/users');
      return response.data.users || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère un utilisateur par son ID
   * @param {number} userId
   * @returns {Promise<Object>}
   */
  getUserById: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data.user;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default userService;

Explications:
- getCurrentUser(): profil de l'utilisateur connecté
- updateProfile(): met à jour le profil ET localStorage
```

---

## Fichier 65/115: frontend/src/services/mlService.js

**Chemin:** `frontend/src/services/mlService.js`

**Prompt pour IA:**
```
Créer un fichier mlService.js dans le dossier frontend/src/services.
Ce fichier gère les requêtes vers l'API ML.

Contenu exact à écrire:

/**
 * Service Machine Learning
 */

import api from './api';

const mlService = {
  /**
   * Fait une prédiction de risque de retard
   * @param {Object} taskData - Données de la tâche
   * @returns {Promise<Object>}
   */
  predictTaskRisk: async (taskData) => {
    try {
      const response = await api.post('/ml/predict-risk', taskData);
      return response.data.prediction;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère les informations sur le modèle ML
   * @returns {Promise<Object>}
   */
  getModelInfo: async () => {
    try {
      const response = await api.get('/ml/model-info');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Calcule le niveau de risque à partir du score
   * @param {number} confidenceScore
   * @returns {Object} - {level: string, color: string, text: string}
   */
  getRiskLevel: (confidenceScore) => {
    if (confidenceScore < 0.3) {
      return {
        level: 'low',
        color: '#10b981', // vert
        text: 'Risque faible'
      };
    } else if (confidenceScore < 0.6) {
      return {
        level: 'medium',
        color: '#f59e0b', // orange
        text: 'Risque moyen'
      };
    } else {
      return {
        level: 'high',
        color: '#ef4444', // rouge
        text: 'Risque élevé'
      };
    }
  }
};

export default mlService;

Explications:
- predictTaskRisk(): appelle le ML pour prédire le risque
- getModelInfo(): récupère les infos du modèle
- getRiskLevel(): helper pour convertir un score en niveau de risque
- Retourne un objet avec level, color et text pour l'UI
```

---

# PHASE 14: FRONTEND - STORE REDUX

## Fichier 66/115: frontend/src/store/index.js

**Chemin:** `frontend/src/store/index.js`

**Prompt pour IA:**
```
Créer un fichier index.js dans le dossier frontend/src/store.
Ce fichier configure le store Redux de l'application.

Contenu exact à écrire:

/**
 * Configuration du store Redux
 */

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import projectReducer from './projectSlice';
import taskReducer from './taskSlice';
import sprintReducer from './sprintSlice';
import uiReducer from './uiSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    projects: projectReducer,
    tasks: taskReducer,
    sprints: sprintReducer,
    ui: uiReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
});

export default store;

Explications:
- configureStore(): crée le store Redux Toolkit
- reducer: objet qui mappe les slices
- auth, projects, tasks, sprints, ui: différentes parties du state
- serializableCheck: false pour éviter les warnings avec les dates
```

---

## Fichier 67/115: frontend/src/store/authSlice.js

**Chemin:** `frontend/src/store/authSlice.js`

**Prompt pour IA:**
```
Créer un fichier authSlice.js dans le dossier frontend/src/store.
Ce fichier gère l'état d'authentification avec Redux Toolkit.

Contenu exact à écrire:

/**
 * Slice Redux pour l'authentification
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../services/authService';

// État initial
const initialState = {
  user: authService.getCurrentUser(),
  isAuthenticated: authService.isAuthenticated(),
  loading: false,
  error: null
};

// Actions asynchrones
export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const data = await authService.login(email, password);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const data = await authService.register(userData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// Slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      authService.logout();
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Erreur de connexion';
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Erreur d\'inscription';
      });
  }
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;

Explications:
- createSlice(): crée un slice Redux Toolkit
- createAsyncThunk(): crée une action asynchrone
- initialState: état initial du slice
- reducers: actions synchrones (logout, clearError)
- extraReducers: gère les actions asynchrones
- .pending, .fulfilled, .rejected: états de l'action async
- state.loading: indicateur de chargement
- action.payload: données retournées par l'action
```

---

## Fichier 68/115: frontend/src/store/projectSlice.js

**Chemin:** `frontend/src/store/projectSlice.js`

**Prompt pour IA:**
```
Créer un fichier projectSlice.js dans le dossier frontend/src/store.
Ce fichier gère l'état des projets avec Redux Toolkit.

Contenu exact à écrire:

/**
 * Slice Redux pour les projets
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import projectService from '../services/projectService';

// État initial
const initialState = {
  projects: [],
  currentProject: null,
  loading: false,
  error: null
};

// Actions asynchrones
export const fetchProjects = createAsyncThunk(
  'projects/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const projects = await projectService.getAllProjects();
      return projects;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchProjectById = createAsyncThunk(
  'projects/fetchById',
  async (projectId, { rejectWithValue }) => {
    try {
      const project = await projectService.getProjectById(projectId);
      return project;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createProject = createAsyncThunk(
  'projects/create',
  async (projectData, { rejectWithValue }) => {
    try {
      const data = await projectService.createProject(projectData);
      return data.project;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateProject = createAsyncThunk(
  'projects/update',
  async ({ projectId, projectData }, { rejectWithValue }) => {
    try {
      const data = await projectService.updateProject(projectId, projectData);
      return data.project;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const deleteProject = createAsyncThunk(
  'projects/delete',
  async (projectId, { rejectWithValue }) => {
    try {
      await projectService.deleteProject(projectId);
      return projectId;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// Slice
const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    clearCurrentProject: (state) => {
      state.currentProject = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all projects
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch project by ID
      .addCase(fetchProjectById.fulfilled, (state, action) => {
        state.currentProject = action.payload;
      })
      // Create project
      .addCase(createProject.fulfilled, (state, action) => {
        state.projects.push(action.payload);
      })
      // Update project
      .addCase(updateProject.fulfilled, (state, action) => {
        const index = state.projects.findIndex(p => p.project_id === action.payload.project_id);
        if (index !== -1) {
          state.projects[index] = action.payload;
        }
        if (state.currentProject?.project_id === action.payload.project_id) {
          state.currentProject = action.payload;
        }
      })
      // Delete project
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.projects = state.projects.filter(p => p.project_id !== action.payload);
      });
  }
});

export const { clearCurrentProject, clearError } = projectSlice.actions;
export default projectSlice.reducer;

Explications:
- Gère plusieurs actions async: fetch, create, update, delete
- state.projects: liste de tous les projets
- state.currentProject: projet actuellement affiché
- findIndex(): trouve l'index d'un élément dans un array
- filter(): crée un nouveau array sans l'élément supprimé
```

---

## Fichier 69/115: frontend/src/store/taskSlice.js

**Chemin:** `frontend/src/store/taskSlice.js`

**Prompt pour IA:**
```
Créer un fichier taskSlice.js dans le dossier frontend/src/store.
Ce fichier gère l'état des tâches avec Redux Toolkit.

Contenu exact à écrire:

/**
 * Slice Redux pour les tâches
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import taskService from '../services/taskService';

// État initial
const initialState = {
  tasks: [],
  currentTask: null,
  loading: false,
  error: null,
  filters: {
    status: null,
    priority: null,
    assignee: null
  }
};

// Actions asynchrones
export const fetchTasksByProject = createAsyncThunk(
  'tasks/fetchByProject',
  async (projectId, { rejectWithValue }) => {
    try {
      const tasks = await taskService.getTasksByProject(projectId);
      return tasks;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchTaskById = createAsyncThunk(
  'tasks/fetchById',
  async (taskId, { rejectWithValue }) => {
    try {
      const task = await taskService.getTaskById(taskId);
      return task;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createTask = createAsyncThunk(
  'tasks/create',
  async (taskData, { rejectWithValue }) => {
    try {
      const data = await taskService.createTask(taskData);
      return data.task;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateTask = createAsyncThunk(
  'tasks/update',
  async ({ taskId, taskData }, { rejectWithValue }) => {
    try {
      const data = await taskService.updateTask(taskId, taskData);
      return data.task;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateTaskStatus = createAsyncThunk(
  'tasks/updateStatus',
  async ({ taskId, newStatus }, { rejectWithValue }) => {
    try {
      const data = await taskService.updateTaskStatus(taskId, newStatus);
      return data.task;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// Slice
const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = { status: null, priority: null, assignee: null };
    },
    clearCurrentTask: (state) => {
      state.currentTask = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch tasks
      .addCase(fetchTasksByProject.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasksByProject.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasksByProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch task by ID
      .addCase(fetchTaskById.fulfilled, (state, action) => {
        state.currentTask = action.payload;
      })
      // Create task
      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })
      // Update task
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(t => t.task_id === action.payload.task_id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      // Update status
      .addCase(updateTaskStatus.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(t => t.task_id === action.payload.task_id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      });
  }
});

export const { setFilter, clearFilters, clearCurrentTask } = taskSlice.actions;
export default taskSlice.reducer;

Explications:
- state.filters: filtres actifs pour les tâches
- setFilter: met à jour les filtres
- ...state.filters, ...action.payload: spread operator pour merger
```

---

## Fichier 70/115: frontend/src/store/sprintSlice.js

**Chemin:** `frontend/src/store/sprintSlice.js`

**Prompt pour IA:**
```
Créer un fichier sprintSlice.js dans le dossier frontend/src/store.
Ce fichier gère l'état des sprints avec Redux Toolkit.

Contenu exact à écrire:

/**
 * Slice Redux pour les sprints
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import sprintService from '../services/sprintService';

// État initial
const initialState = {
  sprints: [],
  currentSprint: null,
  loading: false,
  error: null
};

// Actions asynchrones
export const fetchSprintsByProject = createAsyncThunk(
  'sprints/fetchByProject',
  async (projectId, { rejectWithValue }) => {
    try {
      const sprints = await sprintService.getSprintsByProject(projectId);
      return sprints;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchSprintById = createAsyncThunk(
  'sprints/fetchById',
  async (sprintId, { rejectWithValue }) => {
    try {
      const sprint = await sprintService.getSprintById(sprintId);
      return sprint;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createSprint = createAsyncThunk(
  'sprints/create',
  async (sprintData, { rejectWithValue }) => {
    try {
      const data = await sprintService.createSprint(sprintData);
      return data.sprint;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateSprint = createAsyncThunk(
  'sprints/update',
  async ({ sprintId, sprintData }, { rejectWithValue }) => {
    try {
      const data = await sprintService.updateSprint(sprintId, sprintData);
      return data.sprint;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// Slice
const sprintSlice = createSlice({
  name: 'sprints',
  initialState,
  reducers: {
    clearCurrentSprint: (state) => {
      state.currentSprint = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch sprints
      .addCase(fetchSprintsByProject.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSprintsByProject.fulfilled, (state, action) => {
        state.loading = false;
        state.sprints = action.payload;
      })
      .addCase(fetchSprintsByProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch sprint by ID
      .addCase(fetchSprintById.fulfilled, (state, action) => {
        state.currentSprint = action.payload;
      })
      // Create sprint
      .addCase(createSprint.fulfilled, (state, action) => {
        state.sprints.push(action.payload);
      })
      // Update sprint
      .addCase(updateSprint.fulfilled, (state, action) => {
        const index = state.sprints.findIndex(s => s.sprint_id === action.payload.sprint_id);
        if (index !== -1) {
          state.sprints[index] = action.payload;
        }
      });
  }
});

export const { clearCurrentSprint } = sprintSlice.actions;
export default sprintSlice.reducer;

Explications:
- Même pattern que projectSlice et taskSlice
- Gère les sprints d'un projet
```

Voulez-vous que je continue avec le reste (uiSlice, utilitaires frontend, et tous les composants)?
