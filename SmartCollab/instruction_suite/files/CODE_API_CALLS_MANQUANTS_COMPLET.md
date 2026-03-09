# 🔧 CODE COMPLET DES API CALLS MANQUANTS
## Services et Redux Slices à ajouter/modifier

---

# FICHIER 1: projectService.js (COMPLÉTÉ)

**Chemin:** `frontend/src/services/projectService.js`

**Remplacer complètement le fichier par:**

```javascript
/**
 * Service pour la gestion des projets
 */

import api from './api';

const projectService = {
  // Projets de base (déjà implémentés)
  getAllProjects: async () => {
    return await api.get('/projects');
  },

  getProjectById: async (projectId) => {
    return await api.get(`/projects/${projectId}`);
  },

  createProject: async (projectData) => {
    return await api.post('/projects', projectData);
  },

  updateProject: async (projectId, projectData) => {
    return await api.put(`/projects/${projectId}`, projectData);
  },

  deleteProject: async (projectId) => {
    return await api.delete(`/projects/${projectId}`);
  },

  // NOUVEAUX: Membres de projet
  getProjectMembers: async (projectId) => {
    return await api.get(`/projects/${projectId}/members`);
  },

  addProjectMember: async (projectId, userId) => {
    return await api.post(`/projects/${projectId}/members`, { user_id: userId });
  },

  removeProjectMember: async (projectId, userId) => {
    return await api.delete(`/projects/${projectId}/members/${userId}`);
  },

  // NOUVEAU: Tâches d'un projet
  getProjectTasks: async (projectId) => {
    return await api.get(`/projects/${projectId}/tasks`);
  },

  // NOUVEAU: Sprints d'un projet
  getProjectSprints: async (projectId) => {
    return await api.get(`/projects/${projectId}/sprints`);
  }
};

export default projectService;
```

---

# FICHIER 2: taskService.js (COMPLÉTÉ)

**Chemin:** `frontend/src/services/taskService.js`

**Remplacer complètement le fichier par:**

```javascript
/**
 * Service pour la gestion des tâches
 */

import api from './api';

const taskService = {
  // Tâches de base (déjà implémentés)
  getAllTasks: async (filters = {}) => {
    const params = new URLSearchParams();
    
    if (filters.project_id) params.append('project_id', filters.project_id);
    if (filters.sprint_id) params.append('sprint_id', filters.sprint_id);
    if (filters.status) params.append('status', filters.status);
    if (filters.user_id) params.append('user_id', filters.user_id);
    
    const queryString = params.toString();
    return await api.get(`/tasks${queryString ? '?' + queryString : ''}`);
  },

  getTaskById: async (taskId) => {
    return await api.get(`/tasks/${taskId}`);
  },

  createTask: async (taskData) => {
    return await api.post('/tasks', taskData);
  },

  updateTask: async (taskId, taskData) => {
    return await api.put(`/tasks/${taskId}`, taskData);
  },

  deleteTask: async (taskId) => {
    return await api.delete(`/tasks/${taskId}`);
  },

  // NOUVEAU: Changer uniquement le statut
  updateTaskStatus: async (taskId, status) => {
    return await api.patch(`/tasks/${taskId}/status`, { task_status: status });
  },

  // NOUVEAUX: Commentaires
  getTaskComments: async (taskId) => {
    return await api.get(`/tasks/${taskId}/comments`);
  },

  addTaskComment: async (taskId, commentText) => {
    return await api.post(`/tasks/${taskId}/comments`, { comment_text: commentText });
  },

  // NOUVEAU: Tâches d'un utilisateur
  getUserTasks: async (userId) => {
    return await api.get(`/users/${userId}/tasks`);
  }
};

export default taskService;
```

---

# FICHIER 3: sprintService.js (COMPLÉTÉ)

**Chemin:** `frontend/src/services/sprintService.js`

**Remplacer complètement le fichier par:**

```javascript
/**
 * Service pour la gestion des sprints
 */

import api from './api';

const sprintService = {
  // Sprints de base (déjà implémentés)
  getAllSprints: async (projectId = null) => {
    const url = projectId ? `/sprints?project_id=${projectId}` : '/sprints';
    return await api.get(url);
  },

  getSprintById: async (sprintId) => {
    return await api.get(`/sprints/${sprintId}`);
  },

  createSprint: async (sprintData) => {
    return await api.post('/sprints', sprintData);
  },

  updateSprint: async (sprintId, sprintData) => {
    return await api.put(`/sprints/${sprintId}`, sprintData);
  },

  deleteSprint: async (sprintId) => {
    return await api.delete(`/sprints/${sprintId}`);
  },

  // NOUVEAU: Tâches d'un sprint
  getSprintTasks: async (sprintId) => {
    return await api.get(`/sprints/${sprintId}/tasks`);
  },

  // NOUVEAU: Obtenir les sprints d'un projet (alias)
  getSprintsByProject: async (projectId) => {
    return await api.get(`/projects/${projectId}/sprints`);
  }
};

export default sprintService;
```

---

# FICHIER 4: projectSlice.js (COMPLÉTÉ)

**Chemin:** `frontend/src/store/projectSlice.js`

**Remplacer complètement le fichier par:**

```javascript
/**
 * Redux Slice pour les projets
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import projectService from '../services/projectService';

// Actions asynchrones

// Projets de base
export const fetchProjects = createAsyncThunk(
  'projects/fetchProjects',
  async (_, { rejectWithValue }) => {
    try {
      const response = await projectService.getAllProjects();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const fetchProjectById = createAsyncThunk(
  'projects/fetchProjectById',
  async (projectId, { rejectWithValue }) => {
    try {
      const response = await projectService.getProjectById(projectId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const createProject = createAsyncThunk(
  'projects/createProject',
  async (projectData, { rejectWithValue }) => {
    try {
      const response = await projectService.createProject(projectData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const updateProject = createAsyncThunk(
  'projects/updateProject',
  async ({ projectId, projectData }, { rejectWithValue }) => {
    try {
      const response = await projectService.updateProject(projectId, projectData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const deleteProject = createAsyncThunk(
  'projects/deleteProject',
  async (projectId, { rejectWithValue }) => {
    try {
      await projectService.deleteProject(projectId);
      return projectId;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// NOUVEAUX: Membres de projet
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

// NOUVEAUX: Tâches et sprints du projet
export const fetchProjectTasks = createAsyncThunk(
  'projects/fetchProjectTasks',
  async (projectId, { rejectWithValue }) => {
    try {
      const response = await projectService.getProjectTasks(projectId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const fetchProjectSprints = createAsyncThunk(
  'projects/fetchProjectSprints',
  async (projectId, { rejectWithValue }) => {
    try {
      const response = await projectService.getProjectSprints(projectId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Initial state
const initialState = {
  projects: [],
  currentProject: null,
  currentProjectMembers: [],
  currentProjectTasks: [],
  currentProjectSprints: [],
  loading: false,
  error: null
};

// Slice
const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    clearCurrentProject: (state) => {
      state.currentProject = null;
      state.currentProjectMembers = [];
      state.currentProjectTasks = [];
      state.currentProjectSprints = [];
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch projects
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload.projects || action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Failed to fetch projects';
      })
      
      // Fetch project by ID
      .addCase(fetchProjectById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjectById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProject = action.payload;
      })
      .addCase(fetchProjectById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Failed to fetch project';
      })
      
      // Create project
      .addCase(createProject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.loading = false;
        state.projects.push(action.payload.project);
      })
      .addCase(createProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Failed to create project';
      })
      
      // Update project
      .addCase(updateProject.fulfilled, (state, action) => {
        const index = state.projects.findIndex(p => p.project_id === action.payload.project.project_id);
        if (index !== -1) {
          state.projects[index] = { ...state.projects[index], ...action.payload.project };
        }
        if (state.currentProject?.project_id === action.payload.project.project_id) {
          state.currentProject = { ...state.currentProject, ...action.payload.project };
        }
      })
      
      // Delete project
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.projects = state.projects.filter(p => p.project_id !== action.payload);
      })
      
      // Fetch project members
      .addCase(fetchProjectMembers.fulfilled, (state, action) => {
        state.currentProjectMembers = action.payload.members || action.payload;
      })
      
      // Add member
      .addCase(addMemberToProject.fulfilled, (state, action) => {
        state.currentProjectMembers.push(action.payload.member);
      })
      
      // Remove member
      .addCase(removeMemberFromProject.fulfilled, (state, action) => {
        state.currentProjectMembers = state.currentProjectMembers.filter(
          m => m.user_id !== action.payload.userId
        );
      })
      
      // Fetch project tasks
      .addCase(fetchProjectTasks.fulfilled, (state, action) => {
        state.currentProjectTasks = action.payload.tasks || action.payload;
      })
      
      // Fetch project sprints
      .addCase(fetchProjectSprints.fulfilled, (state, action) => {
        state.currentProjectSprints = action.payload.sprints || action.payload;
      });
  }
});

export const { clearCurrentProject, clearError } = projectSlice.actions;
export default projectSlice.reducer;
```

---

# FICHIER 5: taskSlice.js (COMPLÉTÉ)

**Chemin:** `frontend/src/store/taskSlice.js`

**Remplacer complètement le fichier par:**

```javascript
/**
 * Redux Slice pour les tâches
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import taskService from '../services/taskService';

// Actions asynchrones

// Tâches de base
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await taskService.getAllTasks(filters);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const fetchTasksByProject = createAsyncThunk(
  'tasks/fetchTasksByProject',
  async (projectId, { rejectWithValue }) => {
    try {
      const response = await taskService.getAllTasks({ project_id: projectId });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const fetchTaskById = createAsyncThunk(
  'tasks/fetchTaskById',
  async (taskId, { rejectWithValue }) => {
    try {
      const response = await taskService.getTaskById(taskId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (taskData, { rejectWithValue }) => {
    try {
      const response = await taskService.createTask(taskData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async ({ taskId, taskData }, { rejectWithValue }) => {
    try {
      const response = await taskService.updateTask(taskId, taskData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (taskId, { rejectWithValue }) => {
    try {
      await taskService.deleteTask(taskId);
      return taskId;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// NOUVEAU: Changer le statut
export const changeTaskStatus = createAsyncThunk(
  'tasks/changeStatus',
  async ({ taskId, status }, { rejectWithValue }) => {
    try {
      await taskService.updateTaskStatus(taskId, status);
      return { taskId, status };
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// NOUVEAUX: Commentaires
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

// NOUVEAU: Tâches d'un utilisateur
export const fetchUserTasks = createAsyncThunk(
  'tasks/fetchUserTasks',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await taskService.getUserTasks(userId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Initial state
const initialState = {
  tasks: [],
  currentTask: null,
  currentTaskComments: [],
  filters: {
    status: null,
    priority: null,
    assignee: null
  },
  loading: false,
  error: null
};

// Slice
const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = { status: null, priority: null, assignee: null };
    },
    clearCurrentTask: (state) => {
      state.currentTask = null;
      state.currentTaskComments = [];
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch tasks
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload.tasks || action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Failed to fetch tasks';
      })
      
      // Fetch tasks by project
      .addCase(fetchTasksByProject.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload.tasks || action.payload;
      })
      
      // Fetch task by ID
      .addCase(fetchTaskById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentTask = action.payload;
      })
      
      // Create task
      .addCase(createTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks.push(action.payload.task);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Failed to create task';
      })
      
      // Update task
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(t => t.task_id === action.payload.task.task_id);
        if (index !== -1) {
          state.tasks[index] = { ...state.tasks[index], ...action.payload.task };
        }
        if (state.currentTask?.task_id === action.payload.task.task_id) {
          state.currentTask = { ...state.currentTask, ...action.payload.task };
        }
      })
      
      // Delete task
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(t => t.task_id !== action.payload);
      })
      
      // Change task status
      .addCase(changeTaskStatus.fulfilled, (state, action) => {
        const task = state.tasks.find(t => t.task_id === action.payload.taskId);
        if (task) {
          task.task_status = action.payload.status;
        }
        if (state.currentTask?.task_id === action.payload.taskId) {
          state.currentTask.task_status = action.payload.status;
        }
      })
      
      // Fetch task comments
      .addCase(fetchTaskComments.fulfilled, (state, action) => {
        state.currentTaskComments = action.payload.comments || action.payload;
      })
      
      // Create task comment
      .addCase(createTaskComment.fulfilled, (state, action) => {
        state.currentTaskComments.push(action.payload.comment);
      });
  }
});

export const { setFilters, clearFilters, clearCurrentTask, clearError } = taskSlice.actions;
export default taskSlice.reducer;
```

---

# FICHIER 6: sprintSlice.js (COMPLÉTÉ)

**Chemin:** `frontend/src/store/sprintSlice.js`

**Ajouter cette action manquante:**

```javascript
// NOUVEAU: Tâches d'un sprint
export const fetchSprintTasks = createAsyncThunk(
  'sprints/fetchSprintTasks',
  async (sprintId, { rejectWithValue }) => {
    try {
      const response = await sprintService.getSprintTasks(sprintId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Dans initialState, ajouter:
const initialState = {
  sprints: [],
  currentSprint: null,
  currentSprintTasks: [], // NOUVEAU
  loading: false,
  error: null
};

// Dans extraReducers, ajouter:
.addCase(fetchSprintTasks.fulfilled, (state, action) => {
  state.currentSprintTasks = action.payload.tasks || action.payload;
})
```

---

# UTILISATION DANS LES COMPOSANTS

## Exemple 1: ProjectMembers avec API calls

**Fichier:** `src/components/projects/ProjectMembers.jsx`

```jsx
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchProjectMembers, 
  addMemberToProject, 
  removeMemberFromProject 
} from '../../store/projectSlice';
import { fetchUsers } from '../../store/userSlice'; // Supposé existant
import './ProjectMembers.css';

const ProjectMembers = ({ projectId }) => {
  const dispatch = useDispatch();
  const { currentProjectMembers, loading } = useSelector(state => state.projects);
  const { users } = useSelector(state => state.users);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState('');

  useEffect(() => {
    dispatch(fetchProjectMembers(projectId));
    dispatch(fetchUsers()); // Pour la liste de sélection
  }, [projectId, dispatch]);

  const handleAddMember = () => {
    if (selectedUserId) {
      dispatch(addMemberToProject({ projectId, userId: parseInt(selectedUserId) }));
      setShowAddModal(false);
      setSelectedUserId('');
    }
  };

  const handleRemoveMember = (userId) => {
    if (window.confirm('Retirer ce membre du projet?')) {
      dispatch(removeMemberFromProject({ projectId, userId }));
    }
  };

  return (
    <div className="project-members">
      <div className="members-header">
        <h3>Membres de l'équipe</h3>
        <button 
          className="btn btn-primary btn-sm"
          onClick={() => setShowAddModal(true)}
        >
          + Ajouter un membre
        </button>
      </div>

      {loading && <p>Chargement...</p>}

      <div className="members-list">
        {currentProjectMembers.map(member => (
          <div key={member.user_id} className="member-card">
            <div className="member-avatar">
              {member.full_name.charAt(0).toUpperCase()}
            </div>
            <div className="member-info">
              <h4>{member.full_name}</h4>
              <p>{member.email}</p>
              <span className="member-role">{member.primary_skill}</span>
            </div>
            <button 
              className="btn-remove"
              onClick={() => handleRemoveMember(member.user_id)}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="modal-backdrop" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>Ajouter un membre</h3>
            <select 
              value={selectedUserId} 
              onChange={(e) => setSelectedUserId(e.target.value)}
            >
              <option value="">Sélectionner un utilisateur</option>
              {users
                .filter(u => !currentProjectMembers.find(m => m.user_id === u.user_id))
                .map(user => (
                  <option key={user.user_id} value={user.user_id}>
                    {user.full_name} ({user.email})
                  </option>
                ))
              }
            </select>
            <div className="modal-actions">
              <button onClick={() => setShowAddModal(false)}>Annuler</button>
              <button onClick={handleAddMember}>Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectMembers;
```

---

## Exemple 2: TaskDetails avec commentaires

**Fichier:** `src/components/tasks/TaskDetails.jsx`

```jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchTaskById, 
  fetchTaskComments, 
  createTaskComment 
} from '../../store/taskSlice';
import AIRiskBadge from './AIRiskBadge';
import './TaskDetails.css';

const TaskDetails = () => {
  const { taskId } = useParams();
  const dispatch = useDispatch();
  const { currentTask, currentTaskComments, loading } = useSelector(state => state.tasks);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    dispatch(fetchTaskById(taskId));
    dispatch(fetchTaskComments(taskId));
  }, [taskId, dispatch]);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      dispatch(createTaskComment({ taskId, commentText }));
      setCommentText('');
    }
  };

  if (loading) return <div>Chargement...</div>;
  if (!currentTask) return <div>Tâche introuvable</div>;

  return (
    <div className="task-details">
      <h1>{currentTask.task_name}</h1>
      
      <div className="task-meta">
        <span>Type: {currentTask.task_type}</span>
        <span>Priorité: {currentTask.task_priority}/5</span>
        <span>Complexité: {currentTask.task_complexity}/7</span>
        <span>Temps estimé: {currentTask.estimated_time_hours}h</span>
      </div>

      {currentTask.ml_risk_score && (
        <AIRiskBadge riskScore={currentTask.ml_risk_score} />
      )}

      <div className="task-description">
        <h3>Description</h3>
        <p>{currentTask.task_description || 'Aucune description'}</p>
      </div>

      <div className="task-comments">
        <h3>Commentaires ({currentTaskComments.length})</h3>
        
        <form onSubmit={handleAddComment} className="comment-form">
          <textarea 
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Ajouter un commentaire..."
            rows="3"
          />
          <button type="submit" className="btn btn-primary">
            Commenter
          </button>
        </form>

        <div className="comments-list">
          {currentTaskComments.map(comment => (
            <div key={comment.comment_id} className="comment-item">
              <div className="comment-header">
                <strong>{comment.user?.full_name}</strong>
                <span>{new Date(comment.created_at).toLocaleString('fr-FR')}</span>
              </div>
              <p>{comment.comment_text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
```

---

## Exemple 3: TaskKanban avec changement de statut

**Fichier:** `src/components/tasks/TaskKanban.jsx`

```jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasksByProject, changeTaskStatus } from '../../store/taskSlice';
import TaskCard from './TaskCard';
import './TaskKanban.css';

const TaskKanban = ({ projectId }) => {
  const dispatch = useDispatch();
  const { tasks, loading } = useSelector(state => state.tasks);

  useEffect(() => {
    dispatch(fetchTasksByProject(projectId));
  }, [projectId, dispatch]);

  const handleStatusChange = (taskId, newStatus) => {
    dispatch(changeTaskStatus({ taskId, status: newStatus }));
  };

  const columns = [
    { status: 'To Do', label: 'À faire', color: '#e5e7eb' },
    { status: 'In Progress', label: 'En cours', color: '#dbeafe' },
    { status: 'Done', label: 'Terminé', color: '#d1fae5' }
  ];

  return (
    <div className="kanban-board">
      {columns.map(column => (
        <div key={column.status} className="kanban-column">
          <div 
            className="column-header" 
            style={{ background: column.color }}
          >
            <h3>{column.label}</h3>
            <span className="task-count">
              {tasks.filter(t => t.task_status === column.status).length}
            </span>
          </div>

          <div className="column-tasks">
            {tasks
              .filter(task => task.task_status === column.status)
              .map(task => (
                <div 
                  key={task.task_id}
                  onClick={() => {
                    // Changer le statut au clic
                    const statuses = ['To Do', 'In Progress', 'Done'];
                    const currentIndex = statuses.indexOf(task.task_status);
                    const nextIndex = (currentIndex + 1) % statuses.length;
                    handleStatusChange(task.task_id, statuses[nextIndex]);
                  }}
                >
                  <TaskCard task={task} />
                </div>
              ))
            }
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskKanban;
```

---

# ✅ RÉCAPITULATIF

## Fichiers modifiés/créés:

1. ✅ **projectService.js** - Ajout de 5 fonctions
2. ✅ **taskService.js** - Ajout de 4 fonctions
3. ✅ **sprintService.js** - Ajout de 2 fonctions
4. ✅ **projectSlice.js** - Ajout de 5 actions async + reducers
5. ✅ **taskSlice.js** - Ajout de 4 actions async + reducers
6. ✅ **sprintSlice.js** - Ajout de 1 action async + reducer

## Composants à mettre à jour:

1. ✅ **ProjectMembers.jsx** - Utilise fetchProjectMembers, addMember, removeMember
2. ✅ **TaskDetails.jsx** - Utilise fetchTaskComments, createTaskComment
3. ✅ **TaskKanban.jsx** - Utilise changeTaskStatus

**Maintenant vous avez TOUS les appels API nécessaires! 🎉**
