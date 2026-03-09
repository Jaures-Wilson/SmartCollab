# GUIDE IMPLEMENTATION - PARTIE 7
## Composants Projects (suite) et Tâches (fichiers 89-98)

---

## Fichier 89/121: frontend/src/components/projects/ProjectForm.jsx

**Chemin:** `frontend/src/components/projects/ProjectForm.jsx`

**Prompt pour IA:**
```
Créer un fichier ProjectForm.jsx dans le dossier frontend/src/components/projects.
Ce composant est le formulaire de création/édition de projet dans un modal.

Contenu exact à écrire:

/**
 * Composant ProjectForm - Formulaire de projet
 */

import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { createProject, updateProject } from '../../store/projectSlice';
import { isValidDate, isFutureDate } from '../../utils/validators';
import Modal from '../common/Modal';
import ErrorMessage from '../common/ErrorMessage';
import LoadingSpinner from '../common/LoadingSpinner';
import './ProjectForm.css';

const ProjectForm = ({ isOpen, onClose, project = null }) => {
  const isEditMode = !!project;
  
  const [formData, setFormData] = useState({
    project_name: '',
    project_start_date: '',
    client_deadline: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const dispatch = useDispatch();

  // Pré-remplir le formulaire en mode édition
  useEffect(() => {
    if (project) {
      setFormData({
        project_name: project.project_name,
        project_start_date: project.project_start_date,
        client_deadline: project.client_deadline
      });
    }
  }, [project]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.project_name || formData.project_name.length < 3) {
      newErrors.project_name = 'Nom du projet requis (min 3 caractères)';
    }

    if (!formData.project_start_date) {
      newErrors.project_start_date = 'Date de début requise';
    } else if (!isValidDate(formData.project_start_date)) {
      newErrors.project_start_date = 'Format de date invalide';
    }

    if (!formData.client_deadline) {
      newErrors.client_deadline = 'Deadline requise';
    } else if (!isValidDate(formData.client_deadline)) {
      newErrors.client_deadline = 'Format de date invalide';
    } else if (!isFutureDate(formData.client_deadline)) {
      newErrors.client_deadline = 'La deadline doit être dans le futur';
    }

    // Vérifier que deadline > start_date
    if (formData.project_start_date && formData.client_deadline) {
      const start = new Date(formData.project_start_date);
      const end = new Date(formData.client_deadline);
      if (end <= start) {
        newErrors.client_deadline = 'La deadline doit être après la date de début';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);
    setError(null);

    try {
      if (isEditMode) {
        await dispatch(updateProject({
          projectId: project.project_id,
          projectData: formData
        })).unwrap();
      } else {
        await dispatch(createProject(formData)).unwrap();
      }
      
      onClose();
    } catch (err) {
      setError(err.error || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={isEditMode ? 'Modifier le projet' : 'Nouveau projet'}
      size="medium"
    >
      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

      <form onSubmit={handleSubmit} className="project-form">
        <div className="form-group">
          <label htmlFor="project_name">Nom du projet *</label>
          <input
            type="text"
            id="project_name"
            name="project_name"
            value={formData.project_name}
            onChange={handleChange}
            className={errors.project_name ? 'error' : ''}
            placeholder="Ex: Nouveau site e-commerce"
          />
          {errors.project_name && <span className="error-text">{errors.project_name}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="project_start_date">Date de début *</label>
            <input
              type="date"
              id="project_start_date"
              name="project_start_date"
              value={formData.project_start_date}
              onChange={handleChange}
              className={errors.project_start_date ? 'error' : ''}
            />
            {errors.project_start_date && <span className="error-text">{errors.project_start_date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="client_deadline">Deadline *</label>
            <input
              type="date"
              id="client_deadline"
              name="client_deadline"
              value={formData.client_deadline}
              onChange={handleChange}
              className={errors.client_deadline ? 'error' : ''}
            />
            {errors.client_deadline && <span className="error-text">{errors.client_deadline}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={onClose}
            disabled={loading}
          >
            Annuler
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? <LoadingSpinner size="small" /> : (isEditMode ? 'Enregistrer' : 'Créer')}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ProjectForm;

Explications:
- isEditMode: détecte si on édite ou crée
- useEffect pour pré-remplir en mode édition
- Validation des dates (futur, deadline > start)
- dispatch createProject ou updateProject selon le mode
```

**Créer ProjectForm.css**
```css
.project-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
}

.btn-secondary {
  background: #e5e7eb;
  color: #374151;
}

.btn-secondary:hover:not(:disabled) {
  background: #d1d5db;
}
```

---

## Fichier 90/121: frontend/src/components/projects/ProjectDetails.jsx

**Chemin:** `frontend/src/components/projects/ProjectDetails.jsx`

**Prompt pour IA:**
```
Créer un fichier ProjectDetails.jsx dans le dossier frontend/src/components/projects.
Ce composant affiche les détails complets d'un projet avec tabs.

Contenu exact à écrire:

/**
 * Composant ProjectDetails - Détails d'un projet
 */

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjectById } from '../../store/projectSlice';
import { fetchSprintsByProject } from '../../store/sprintSlice';
import { fetchTasksByProject } from '../../store/taskSlice';
import { formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner';
import './ProjectDetails.css';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  
  const dispatch = useDispatch();
  const { currentProject, loading } = useSelector(state => state.projects);
  const { sprints } = useSelector(state => state.sprints);
  const { tasks } = useSelector(state => state.tasks);

  useEffect(() => {
    dispatch(fetchProjectById(projectId));
    dispatch(fetchSprintsByProject(projectId));
    dispatch(fetchTasksByProject(projectId));
  }, [dispatch, projectId]);

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!currentProject) {
    return <div className="error-container">Projet introuvable</div>;
  }

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: '📊' },
    { id: 'sprints', label: 'Sprints', icon: '⚡' },
    { id: 'tasks', label: 'Tâches', icon: '✓' },
    { id: 'members', label: 'Équipe', icon: '👥' }
  ];

  return (
    <div className="project-details-container">
      {/* Header */}
      <div className="project-details-header">
        <div>
          <h1>{currentProject.project_name}</h1>
          <div className="project-meta">
            <span>📅 Début: {formatDate(currentProject.project_start_date)}</span>
            <span>⏰ Deadline: {formatDate(currentProject.client_deadline)}</span>
            <span>📊 {tasks.length} tâches</span>
            <span>⚡ {sprints.length} sprints</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{sprints.length}</div>
                <div className="stat-label">Sprints</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{tasks.length}</div>
                <div className="stat-label">Tâches totales</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">
                  {tasks.filter(t => t.task_status === 'Done').length}
                </div>
                <div className="stat-label">Tâches terminées</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">
                  {tasks.filter(t => t.task_status === 'In Progress').length}
                </div>
                <div className="stat-label">En cours</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sprints' && (
          <div className="sprints-tab">
            <h2>Sprints du projet</h2>
            {sprints.length === 0 ? (
              <p>Aucun sprint créé</p>
            ) : (
              <div className="sprint-list">
                {sprints.map(sprint => (
                  <div key={sprint.sprint_id} className="sprint-item">
                    <h3>{sprint.sprint_name}</h3>
                    <p>{formatDate(sprint.sprint_start_date)} - {formatDate(sprint.sprint_end_date)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="tasks-tab">
            <h2>Tâches du projet</h2>
            {tasks.length === 0 ? (
              <p>Aucune tâche créée</p>
            ) : (
              <div className="task-list">
                {tasks.map(task => (
                  <div key={task.task_id} className="task-item">
                    <h4>{task.task_name}</h4>
                    <span className="task-status">{task.task_status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'members' && (
          <div className="members-tab">
            <h2>Membres de l'équipe</h2>
            <p>Fonctionnalité à venir...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;

Explications:
- useParams() pour récupérer l'ID depuis l'URL
- activeTab pour gérer les tabs
- useEffect pour charger projet, sprints et tâches
- Affichage conditionnel selon le tab actif
- filter() pour compter les tâches par statut
```

**Créer ProjectDetails.css**
```css
.project-details-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px 20px;
}

.project-details-header {
  margin-bottom: 30px;
}

.project-details-header h1 {
  font-size: 2rem;
  margin-bottom: 10px;
}

.project-meta {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  color: #666;
}

.tabs {
  display: flex;
  gap: 5px;
  border-bottom: 2px solid #e5e7eb;
  margin-bottom: 30px;
}

.tab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  color: #666;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.tab:hover {
  color: #667eea;
}

.tab.active {
  color: #667eea;
  border-bottom-color: #667eea;
}

.tab-icon {
  font-size: 1.2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.stat-value {
  font-size: 3rem;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 10px;
}

.stat-label {
  color: #666;
  font-size: 0.95rem;
}

.sprint-list, .task-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.sprint-item, .task-item {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.task-status {
  padding: 6px 12px;
  border-radius: 12px;
  background: #e5e7eb;
  font-size: 0.85rem;
  font-weight: 600;
}
```

---

## Fichier 91/121: frontend/src/components/projects/ProjectMembers.jsx

**Chemin:** `frontend/src/components/projects/ProjectMembers.jsx`

**Prompt pour IA:**
```
Créer un fichier ProjectMembers.jsx dans le dossier frontend/src/components/projects.
Ce composant affiche la liste des membres d'un projet (simplifié).

Contenu exact à écrire:

/**
 * Composant ProjectMembers - Membres d'un projet
 */

import React from 'react';
import './ProjectMembers.css';

const ProjectMembers = ({ members = [] }) => {
  // Pour l'instant, composant simple
  // À développer avec vraies données et fonctionnalités
  
  return (
    <div className="project-members">
      <div className="members-header">
        <h3>Membres de l'équipe</h3>
        <button className="btn btn-primary btn-sm">
          + Ajouter un membre
        </button>
      </div>

      <div className="members-list">
        {members.length === 0 ? (
          <p className="empty-message">Aucun membre pour le moment</p>
        ) : (
          members.map(member => (
            <div key={member.user_id} className="member-card">
              <div className="member-avatar">
                {member.full_name.charAt(0).toUpperCase()}
              </div>
              <div className="member-info">
                <h4>{member.full_name}</h4>
                <p>{member.email}</p>
                <span className="member-role">{member.role || 'Developer'}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProjectMembers;

Explications:
- Composant simple pour afficher les membres
- Avatar avec initiale du nom
- À développer plus tard avec vraies fonctionnalités
```

**Créer ProjectMembers.css**
```css
.project-members {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.members-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.members-header h3 {
  margin: 0;
}

.btn-sm {
  padding: 8px 16px;
  font-size: 0.9rem;
}

.members-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 15px;
}

.member-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #f9fafb;
  border-radius: 8px;
}

.member-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.member-info h4 {
  margin: 0 0 5px 0;
  font-size: 1rem;
}

.member-info p {
  margin: 0 0 8px 0;
  color: #666;
  font-size: 0.85rem;
}

.member-role {
  display: inline-block;
  padding: 4px 8px;
  background: #e5e7eb;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
}

.empty-message {
  text-align: center;
  color: #666;
  padding: 40px 20px;
}
```

---

# PHASE 19: COMPOSANTS DE TÂCHES (7 fichiers)

## Fichier 92/121: frontend/src/components/tasks/TaskCard.jsx

**Chemin:** `frontend/src/components/tasks/TaskCard.jsx`

**Prompt pour IA:**
```
Créer un fichier TaskCard.jsx dans le dossier frontend/src/components/tasks.
Ce composant affiche une carte pour une tâche.

Contenu exact à écrire:

/**
 * Composant TaskCard - Carte de tâche
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TASK_PRIORITIES } from '../../utils/constants';
import AIRiskBadge from './AIRiskBadge';
import './TaskCard.css';

const TaskCard = ({ task }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/tasks/${task.task_id}`);
  };

  // Trouver la couleur de la priorité
  const priority = TASK_PRIORITIES.find(p => p.value === task.task_priority);

  return (
    <div className="task-card" onClick={handleClick}>
      <div className="task-card-header">
        <span 
          className="priority-indicator"
          style={{ background: priority?.color }}
          title={priority?.label}
        ></span>
        <h4>{task.task_name}</h4>
      </div>

      <div className="task-card-body">
        <div className="task-meta">
          <span className="task-type">{task.task_type}</span>
          <span className="task-complexity">Complexité: {task.task_complexity}/7</span>
        </div>

        {task.assigned_user && (
          <div className="task-assignee">
            <div className="assignee-avatar">
              {task.assigned_user.full_name?.charAt(0).toUpperCase()}
            </div>
            <span>{task.assigned_user.full_name}</span>
          </div>
        )}

        {task.ml_risk_score && (
          <AIRiskBadge riskScore={task.ml_risk_score} />
        )}
      </div>

      <div className="task-card-footer">
        <span className={`task-status status-${task.task_status.toLowerCase().replace(' ', '-')}`}>
          {task.task_status}
        </span>
        <span className="task-time">⏱️ {task.estimated_time_hours}h</span>
      </div>
    </div>
  );
};

export default TaskCard;

Explications:
- Indicateur de priorité coloré
- Avatar de l'assigné
- Badge de risque ML si présent
- Statut avec classe dynamique pour le style
```

**Créer TaskCard.css**
```css
.task-card {
  background: white;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.2s;
  border-left: 4px solid transparent;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.task-card-header {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 12px;
}

.priority-indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 4px;
}

.task-card-header h4 {
  margin: 0;
  font-size: 0.95rem;
  color: #111;
  line-height: 1.4;
}

.task-card-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 12px;
}

.task-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.8rem;
}

.task-type {
  padding: 3px 8px;
  background: #f3f4f6;
  border-radius: 4px;
  color: #666;
}

.task-complexity {
  color: #666;
}

.task-assignee {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: #666;
}

.assignee-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #667eea;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 600;
}

.task-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 10px;
  border-top: 1px solid #f3f4f6;
}

.task-status {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.status-to-do {
  background: #e5e7eb;
  color: #374151;
}

.status-in-progress {
  background: #dbeafe;
  color: #1e40af;
}

.status-in-review {
  background: #e9d5ff;
  color: #6b21a8;
}

.status-done {
  background: #d1fae5;
  color: #065f46;
}

.status-blocked {
  background: #fee2e2;
  color: #991b1b;
}

.task-time {
  font-size: 0.8rem;
  color: #666;
}
```

---

## Fichier 93/121: frontend/src/components/tasks/TaskList.jsx

**Chemin:** `frontend/src/components/tasks/TaskList.jsx`

**Prompt pour IA:**
```
Créer un fichier TaskList.jsx dans le dossier frontend/src/components/tasks.
Ce composant affiche une liste de tâches avec filtres.

Contenu exact à écrire:

/**
 * Composant TaskList - Liste de tâches
 */

import React from 'react';
import TaskCard from './TaskCard';
import TaskFilters from './TaskFilters';
import './TaskList.css';

const TaskList = ({ tasks, filters, onFilterChange }) => {
  // Filtrer les tâches
  const filteredTasks = tasks.filter(task => {
    if (filters.status && task.task_status !== filters.status) {
      return false;
    }
    if (filters.priority && task.task_priority !== filters.priority) {
      return false;
    }
    if (filters.assignee && task.user_id !== filters.assignee) {
      return false;
    }
    return true;
  });

  return (
    <div className="task-list-container">
      <TaskFilters 
        filters={filters} 
        onFilterChange={onFilterChange} 
      />

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <p>Aucune tâche trouvée</p>
        </div>
      ) : (
        <div className="task-list-grid">
          {filteredTasks.map(task => (
            <TaskCard key={task.task_id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;

Explications:
- filter() pour filtrer selon les critères
- Affiche TaskFilters en haut
- Grid de TaskCard
```

**Créer TaskList.css**
```css
.task-list-container {
  width: 100%;
}

.task-list-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 15px;
  margin-top: 20px;
}

@media (max-width: 768px) {
  .task-list-grid {
    grid-template-columns: 1fr;
  }
}
```

Voulez-vous que je continue avec les 5 autres composants de tâches (TaskForm, TaskDetails, TaskKanban, TaskFilters, AIRiskBadge), puis les sprints, dashboard et les 11 pages?
