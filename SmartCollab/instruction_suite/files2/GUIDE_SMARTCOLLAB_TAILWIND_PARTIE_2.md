# 🎨 SMARTCOLLAB - GUIDE TAILWIND CSS (PARTIE 2)
## Fichiers 89-121 - Projects, Tasks, Sprints, Dashboard, Pages

---

## Fichier 89/121: frontend/src/components/projects/ProjectForm.jsx

**Chemin:** `frontend/src/components/projects/ProjectForm.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant ProjectForm - Formulaire de projet avec Tailwind CSS
 */

import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { createProject, updateProject } from '../../store/projectSlice';
import { isValidDate, isFutureDate } from '../../utils/validators';
import Modal from '../common/Modal';
import ErrorMessage from '../common/ErrorMessage';
import LoadingSpinner from '../common/LoadingSpinner';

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

  // Pré-remplir en mode édition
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
    }

    if (!formData.client_deadline) {
      newErrors.client_deadline = 'Deadline requise';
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

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nom du projet */}
        <div className="space-y-2">
          <label htmlFor="project_name" className="block text-sm font-semibold text-gray-700">
            Nom du projet *
          </label>
          <input
            type="text"
            id="project_name"
            name="project_name"
            value={formData.project_name}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border-2 
                       focus:outline-none focus:ring-2 focus:ring-purple-500
                       transition-colors
                       ${errors.project_name ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Ex: Nouveau site e-commerce"
          />
          {errors.project_name && (
            <p className="text-red-600 text-sm font-medium">{errors.project_name}</p>
          )}
        </div>

        {/* Dates */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="project_start_date" className="block text-sm font-semibold text-gray-700">
              Date de début *
            </label>
            <input
              type="date"
              id="project_start_date"
              name="project_start_date"
              value={formData.project_start_date}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border-2 
                         focus:outline-none focus:ring-2 focus:ring-purple-500
                         transition-colors
                         ${errors.project_start_date ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.project_start_date && (
              <p className="text-red-600 text-sm font-medium">{errors.project_start_date}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="client_deadline" className="block text-sm font-semibold text-gray-700">
              Deadline *
            </label>
            <input
              type="date"
              id="client_deadline"
              name="client_deadline"
              value={formData.client_deadline}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border-2 
                         focus:outline-none focus:ring-2 focus:ring-purple-500
                         transition-colors
                         ${errors.client_deadline ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.client_deadline && (
              <p className="text-red-600 text-sm font-medium">{errors.client_deadline}</p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
          <button 
            type="button" 
            onClick={onClose}
            disabled={loading}
            className="px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg 
                       font-semibold hover:bg-gray-300 transition-colors
                       disabled:opacity-50"
          >
            Annuler
          </button>
          <button 
            type="submit" 
            disabled={loading}
            className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 
                       text-white rounded-lg font-semibold
                       hover:from-purple-700 hover:to-indigo-700
                       disabled:opacity-50 transition-all
                       flex items-center gap-2"
          >
            {loading ? <LoadingSpinner size="small" color="white" /> : (isEditMode ? 'Enregistrer' : 'Créer')}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ProjectForm;
```

---

## Fichier 90/121: frontend/src/components/projects/ProjectDetails.jsx

**Chemin:** `frontend/src/components/projects/ProjectDetails.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant ProjectDetails - Détails de projet avec Tailwind CSS
 */

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjectById, deleteProject } from '../../store/projectSlice';
import { formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner';
import ConfirmDialog from '../common/ConfirmDialog';
import ProjectForm from './ProjectForm';
import ProjectMembers from './ProjectMembers';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  
  const { currentProject, loading } = useSelector(state => state.projects);

  useEffect(() => {
    dispatch(fetchProjectById(id));
  }, [dispatch, id]);

  const handleDelete = async () => {
    try {
      await dispatch(deleteProject(id)).unwrap();
      navigate('/projects');
    } catch (err) {
      console.error('Erreur suppression:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!currentProject) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Projet non trouvé</h2>
        <button
          onClick={() => navigate('/projects')}
          className="text-purple-600 hover:text-purple-700 font-semibold"
        >
          ← Retour aux projets
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <button
              onClick={() => navigate('/projects')}
              className="text-purple-600 hover:text-purple-700 font-semibold mb-2 flex items-center gap-1"
            >
              <span>←</span> Retour aux projets
            </button>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {currentProject.project_name}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                📅 Début: {formatDate(currentProject.project_start_date)}
              </span>
              <span className="flex items-center gap-1">
                ⏰ Deadline: {formatDate(currentProject.client_deadline)}
              </span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setShowEditForm(true)}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg 
                         font-semibold hover:bg-purple-700 transition-colors
                         flex items-center gap-2"
            >
              <span>✏️</span> Modifier
            </button>
            <button
              onClick={() => setShowDeleteDialog(true)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg 
                         font-semibold hover:bg-red-700 transition-colors
                         flex items-center gap-2"
            >
              <span>🗑️</span> Supprimer
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'overview'
                  ? 'border-b-2 border-purple-600 text-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Vue d'ensemble
            </button>
            <button
              onClick={() => setActiveTab('members')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'members'
                  ? 'border-b-2 border-purple-600 text-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Membres
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'tasks'
                  ? 'border-b-2 border-purple-600 text-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Tâches
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-700 mb-2">Informations</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">ID:</span> {currentProject.project_id}</p>
                    <p><span className="font-medium">Statut:</span> En cours</p>
                    <p><span className="font-medium">Créé le:</span> {formatDate(currentProject.project_start_date)}</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-700 mb-2">Progression</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Tâches complétées</span>
                      <span className="font-bold">5 / 10</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500" style={{ width: '50%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'members' && (
            <ProjectMembers projectId={currentProject.project_id} />
          )}

          {activeTab === 'tasks' && (
            <div className="text-center py-12 text-gray-500">
              <p>Les tâches de ce projet apparaîtront ici</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showEditForm && (
        <ProjectForm
          isOpen={showEditForm}
          onClose={() => setShowEditForm(false)}
          project={currentProject}
        />
      )}

      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDelete}
        title="Supprimer le projet"
        message={`Êtes-vous sûr de vouloir supprimer "${currentProject.project_name}" ? Cette action est irréversible.`}
        type="danger"
        confirmText="Supprimer"
      />
    </div>
  );
};

export default ProjectDetails;
```

---

## Fichier 91/121: frontend/src/components/projects/ProjectMembers.jsx

**Chemin:** `frontend/src/components/projects/ProjectMembers.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant ProjectMembers - Membres du projet avec Tailwind CSS
 */

import React from 'react';

const ProjectMembers = ({ projectId }) => {
  // Données mockées - À remplacer par un vrai fetch
  const members = [
    { id: 1, name: 'Jean Dupont', role: 'Chef de projet', avatar: 'JD' },
    { id: 2, name: 'Marie Martin', role: 'Développeur', avatar: 'MM' },
    { id: 3, name: 'Pierre Durand', role: 'Designer', avatar: 'PD' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">
          Membres de l'équipe ({members.length})
        </h3>
        <button className="px-4 py-2 bg-purple-600 text-white rounded-lg 
                           font-semibold hover:bg-purple-700 transition-colors
                           flex items-center gap-2 text-sm">
          <span>+</span> Ajouter
        </button>
      </div>

      <div className="grid gap-4">
        {members.map(member => (
          <div
            key={member.id}
            className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg 
                       hover:bg-gray-100 transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 
                           text-white font-bold flex items-center justify-center text-lg">
              {member.avatar}
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">{member.name}</h4>
              <p className="text-sm text-gray-600">{member.role}</p>
            </div>
            <button className="text-red-600 hover:text-red-700 font-semibold text-sm">
              Retirer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectMembers;
```

---

# PHASE 19: COMPOSANTS TASKS (7 fichiers)

## Fichier 92/121: frontend/src/components/tasks/TaskCard.jsx

**Chemin:** `frontend/src/components/tasks/TaskCard.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant TaskCard - Carte de tâche avec Tailwind CSS
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../../utils/helpers';

const TaskCard = ({ task }) => {
  const navigate = useNavigate();

  const priorityColors = {
    1: 'bg-gray-100 text-gray-700',
    2: 'bg-blue-100 text-blue-700',
    3: 'bg-orange-100 text-orange-700',
    4: 'bg-red-100 text-red-700'
  };

  const statusColors = {
    'To Do': 'bg-gray-100 text-gray-700',
    'In Progress': 'bg-blue-100 text-blue-700',
    'Done': 'bg-green-100 text-green-700'
  };

  return (
    <div 
      onClick={() => navigate(`/tasks/${task.task_id}`)}
      className="bg-white rounded-lg shadow-md hover:shadow-lg 
                 transition-all duration-300 cursor-pointer p-4
                 border border-gray-100 hover:border-purple-300"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-semibold text-gray-900 line-clamp-2">
          {task.task_name}
        </h3>
        <span className={`px-2 py-1 rounded-full text-xs font-bold whitespace-nowrap ${priorityColors[task.task_priority] || priorityColors[1]}`}>
          P{task.task_priority}
        </span>
      </div>

      {/* Type et complexité */}
      <div className="flex gap-2 mb-3 text-xs">
        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">
          {task.task_type}
        </span>
        <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full font-medium">
          Complexité: {task.task_complexity}
        </span>
      </div>

      {/* Statut */}
      <div className="flex items-center justify-between">
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColors[task.task_status] || statusColors['To Do']}`}>
          {task.task_status}
        </span>
        {task.planned_completion_date && (
          <span className="text-xs text-gray-500">
            📅 {formatDate(task.planned_completion_date)}
          </span>
        )}
      </div>

      {/* Badge ML si disponible */}
      {task.ml_risk_score && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2 text-xs">
            <span>🤖</span>
            <span className="font-semibold text-gray-700">
              Risque: {(task.ml_risk_score * 100).toFixed(0)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
```

---

## Fichier 93/121: frontend/src/components/tasks/TaskList.jsx

**Chemin:** `frontend/src/components/tasks/TaskList.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant TaskList - Liste de tâches avec Tailwind CSS
 */

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks } from '../../store/taskSlice';
import TaskCard from './TaskCard';
import TaskFilters from './TaskFilters';
import LoadingSpinner from '../common/LoadingSpinner';

const TaskList = () => {
  const [filters, setFilters] = useState({
    status: null,
    priority: null,
    assignee: null
  });

  const dispatch = useDispatch();
  const { tasks, loading } = useSelector(state => state.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  // Filtrer les tâches
  const filteredTasks = tasks.filter(task => {
    if (filters.status && task.task_status !== filters.status) return false;
    if (filters.priority && task.task_priority !== filters.priority) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mes Tâches</h1>
          <p className="text-gray-600 mt-1">
            {filteredTasks.length} tâche{filteredTasks.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 
                           text-white font-semibold rounded-lg
                           hover:from-purple-700 hover:to-indigo-700
                           transition-all transform hover:scale-105 shadow-md
                           flex items-center gap-2 justify-center">
          <span>+</span> Nouvelle tâche
        </button>
      </div>

      {/* Filtres */}
      <TaskFilters filters={filters} onFilterChange={setFilters} />

      {/* Loading */}
      {loading && (
        <div className="flex justify-center py-20">
          <LoadingSpinner size="large" />
        </div>
      )}

      {/* Empty state */}
      {!loading && filteredTasks.length === 0 && (
        <div className="text-center py-20 space-y-4">
          <div className="text-8xl">✓</div>
          <h2 className="text-2xl font-bold text-gray-800">Aucune tâche</h2>
          <p className="text-gray-600">
            {tasks.length === 0 
              ? 'Créez votre première tâche' 
              : 'Aucune tâche ne correspond aux filtres'}
          </p>
        </div>
      )}

      {/* Grid de tâches */}
      {!loading && filteredTasks.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTasks.map(task => (
            <TaskCard key={task.task_id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
```

---

## Fichier 94/121: frontend/src/components/tasks/TaskForm.jsx

**Utiliser la même structure que ProjectForm mais avec les champs de tâche**

---

## Fichier 95/121: frontend/src/components/tasks/TaskDetails.jsx

**Utiliser la même structure que ProjectDetails**

---

## Fichier 96/121: frontend/src/components/tasks/TaskKanban.jsx

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant TaskKanban - Vue Kanban avec Tailwind CSS
 */

import React from 'react';
import { useSelector } from 'react-redux';
import TaskCard from './TaskCard';

const TaskKanban = () => {
  const { tasks } = useSelector(state => state.tasks);

  const columns = [
    { id: 'To Do', title: 'À faire', color: 'bg-gray-100' },
    { id: 'In Progress', title: 'En cours', color: 'bg-blue-100' },
    { id: 'Done', title: 'Terminé', color: 'bg-green-100' }
  ];

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.task_status === status);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Vue Kanban</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(column => {
          const columnTasks = getTasksByStatus(column.id);
          
          return (
            <div key={column.id} className="flex flex-col">
              {/* Header de colonne */}
              <div className={`${column.color} rounded-t-lg px-4 py-3 border-b-4 border-gray-300`}>
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-gray-900">{column.title}</h2>
                  <span className="bg-white px-2 py-1 rounded-full text-sm font-bold text-gray-700">
                    {columnTasks.length}
                  </span>
                </div>
              </div>

              {/* Liste de tâches */}
              <div className="bg-gray-50 rounded-b-lg p-4 space-y-3 min-h-[400px]">
                {columnTasks.map(task => (
                  <TaskCard key={task.task_id} task={task} />
                ))}
                
                {columnTasks.length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    Aucune tâche
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TaskKanban;
```

---

## Fichier 97/121: frontend/src/components/tasks/TaskFilters.jsx

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant TaskFilters - Filtres de tâches avec Tailwind CSS
 */

import React from 'react';
import { TASK_STATUSES, TASK_PRIORITIES } from '../../utils/constants';

const TaskFilters = ({ filters, onFilterChange }) => {
  const handleChange = (name, value) => {
    onFilterChange({ ...filters, [name]: value === '' ? null : value });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Statut */}
        <select 
          value={filters.status || ''} 
          onChange={(e) => handleChange('status', e.target.value)}
          className="px-4 py-2 border-2 border-gray-300 rounded-lg
                     focus:outline-none focus:border-purple-500 transition-colors"
        >
          <option value="">Tous les statuts</option>
          {TASK_STATUSES.map(status => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>

        {/* Priorité */}
        <select 
          value={filters.priority || ''} 
          onChange={(e) => handleChange('priority', e.target.value ? Number(e.target.value) : '')}
          className="px-4 py-2 border-2 border-gray-300 rounded-lg
                     focus:outline-none focus:border-purple-500 transition-colors"
        >
          <option value="">Toutes les priorités</option>
          {TASK_PRIORITIES.map(priority => (
            <option key={priority.value} value={priority.value}>
              {priority.label}
            </option>
          ))}
        </select>

        {/* Bouton reset */}
        <button 
          onClick={() => onFilterChange({ status: null, priority: null, assignee: null })}
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg 
                     font-semibold hover:bg-gray-300 transition-colors"
        >
          Réinitialiser
        </button>
      </div>
    </div>
  );
};

export default TaskFilters;
```

---

## Fichier 98/121: frontend/src/components/tasks/AIRiskBadge.jsx

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant AIRiskBadge - Badge de risque ML avec Tailwind CSS
 */

import React from 'react';
import { getRiskColor, getRiskLabel } from '../../utils/helpers';

const AIRiskBadge = ({ riskScore }) => {
  const color = getRiskColor(riskScore);
  const label = getRiskLabel(riskScore);

  // Convertir hex en rgb pour opacity
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : '0, 0, 0';
  };

  return (
    <div 
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                 text-sm font-bold border-2"
      style={{ 
        backgroundColor: `rgba(${hexToRgb(color)}, 0.1)`,
        borderColor: color,
        color: color
      }}
      title={`Score: ${(riskScore * 100).toFixed(0)}%`}
    >
      <span>🤖</span>
      <span>{label} ({(riskScore * 100).toFixed(0)}%)</span>
    </div>
  );
};

export default AIRiskBadge;
```

---

# PHASE 20: COMPOSANTS SPRINTS (4 fichiers)

## Fichier 99/121: frontend/src/components/sprints/SprintCard.jsx

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant SprintCard - Carte de sprint avec Tailwind CSS
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../../utils/helpers';

const SprintCard = ({ sprint }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/sprints/${sprint.sprint_id}`)}
      className="bg-white rounded-xl shadow-md hover:shadow-xl 
                 transition-all duration-300 cursor-pointer p-6
                 border border-gray-100 hover:border-purple-300
                 hover:-translate-y-1"
    >
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        {sprint.sprint_name}
      </h3>
      
      <div className="space-y-3 text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <span>📅</span>
          <span>{formatDate(sprint.sprint_start_date)}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <span>⏰</span>
          <span>{formatDate(sprint.sprint_end_date)}</span>
        </div>

        <div className="pt-3 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">10 tâches</span>
            <span className="font-bold text-purple-600">60% complété</span>
          </div>
          <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500" 
                 style={{ width: '60%' }}>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SprintCard;
```

---

## Fichier 100/121: frontend/src/components/sprints/SprintList.jsx

**Utiliser la même structure que ProjectList**

---

## Fichier 101/121: frontend/src/components/sprints/SprintForm.jsx

**Utiliser la même structure que ProjectForm**

---

## Fichier 102/121: frontend/src/components/sprints/SprintTimeline.jsx

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant SprintTimeline - Timeline des sprints avec Tailwind CSS
 */

import React from 'react';
import { formatDate } from '../../utils/helpers';

const SprintTimeline = ({ sprints }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Timeline des Sprints</h3>
      
      <div className="space-y-4">
        {sprints.map((sprint, index) => (
          <div key={sprint.sprint_id} className="flex items-center gap-4">
            {/* Point */}
            <div className="flex-shrink-0 w-4 h-4 rounded-full bg-purple-600"></div>
            
            {/* Ligne */}
            {index < sprints.length - 1 && (
              <div className="absolute left-8 w-0.5 h-20 bg-gray-300 mt-16"></div>
            )}
            
            {/* Contenu */}
            <div className="flex-1 bg-gradient-to-r from-purple-50 to-indigo-50 
                           rounded-lg p-4 border-l-4 border-purple-600">
              <h4 className="font-bold text-gray-900 mb-2">{sprint.sprint_name}</h4>
              <p className="text-sm text-gray-600">
                {formatDate(sprint.sprint_start_date)} - {formatDate(sprint.sprint_end_date)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SprintTimeline;
```

---

# PHASE 21: COMPOSANTS DASHBOARD (4 fichiers)

## Fichier 103/121: frontend/src/components/dashboard/StatsCard.jsx

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant StatsCard - Carte de statistique avec Tailwind CSS
 */

import React from 'react';

const StatsCard = ({ title, value, icon, color = '#8b5cf6' }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-md p-6 
                 border-l-4 hover:shadow-lg transition-shadow"
      style={{ borderLeftColor: color }}
    >
      <div className="flex items-center gap-4">
        <div className="text-5xl" style={{ color }}>
          {icon}
        </div>
        <div>
          <div className="text-3xl font-bold text-gray-900">{value}</div>
          <div className="text-gray-600 text-sm mt-1">{title}</div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
```

---

## Fichier 104/121: frontend/src/components/dashboard/PerformanceChart.jsx

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant PerformanceChart - Graphique de performance avec Tailwind CSS
 */

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PerformanceChart = ({ data }) => {
  const chartData = data || [
    { week: 'S1', completed: 12, planned: 15 },
    { week: 'S2', completed: 18, planned: 20 },
    { week: 'S3', completed: 22, planned: 25 },
    { week: 'S4', completed: 15, planned: 18 },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Performance du Sprint</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="week" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '0.5rem'
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="completed" 
            stroke="#10b981" 
            strokeWidth={3}
            name="Complétées" 
          />
          <Line 
            type="monotone" 
            dataKey="planned" 
            stroke="#3b82f6" 
            strokeWidth={3}
            name="Planifiées" 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;
```

---

## Fichier 105/121: frontend/src/components/dashboard/RecentActivities.jsx

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant RecentActivities - Activités récentes avec Tailwind CSS
 */

import React from 'react';
import { formatRelativeTime } from '../../utils/formatters';

const RecentActivities = ({ activities = [] }) => {
  const mockActivities = activities.length > 0 ? activities : [
    { id: 1, user: 'John Doe', action: 'a créé la tâche', target: 'Login Page', time: new Date(Date.now() - 2 * 60 * 60 * 1000) },
    { id: 2, user: 'Jane Smith', action: 'a terminé', target: 'API Integration', time: new Date(Date.now() - 5 * 60 * 60 * 1000) },
    { id: 3, user: 'Bob Johnson', action: 'a commenté sur', target: 'Bug Fix #123', time: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Activités récentes</h3>
      
      <div className="space-y-4">
        {mockActivities.map(activity => (
          <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 
                           flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {activity.user.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-800">
                <span className="font-semibold">{activity.user}</span>
                {' '}{activity.action}{' '}
                <span className="font-semibold text-purple-600">{activity.target}</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {formatRelativeTime ? formatRelativeTime(activity.time) : 'Il y a quelques heures'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivities;
```

---

## Fichier 106/121: frontend/src/components/dashboard/TeamOverview.jsx

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant TeamOverview - Vue d'ensemble de l'équipe avec Tailwind CSS
 */

import React from 'react';

const TeamOverview = () => {
  const teamMembers = [
    { id: 1, name: 'Jean Dupont', role: 'Dev', tasks: 5, avatar: 'JD' },
    { id: 2, name: 'Marie Martin', role: 'Design', tasks: 3, avatar: 'MM' },
    { id: 3, name: 'Pierre Durand', role: 'PM', tasks: 8, avatar: 'PD' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Équipe</h3>
      
      <div className="space-y-3">
        {teamMembers.map(member => (
          <div key={member.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 
                           text-white font-bold flex items-center justify-center text-lg">
              {member.avatar}
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">{member.name}</h4>
              <p className="text-sm text-gray-600">{member.role}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-600">{member.tasks}</div>
              <div className="text-xs text-gray-500">tâches</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamOverview;
```

---

**✅ Suite dans le prochain fichier avec toutes les PAGES (107-121)...**
