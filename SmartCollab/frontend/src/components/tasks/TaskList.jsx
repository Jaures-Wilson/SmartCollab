/**
 * Composant TaskList - Liste de tâches avec Tailwind CSS
 */

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, fetchTasksByProject } from '../../store/taskSlice';
import TaskCard from './TaskCard';
import TaskFilters from './TaskFilters';
import TaskForm from './TaskForm';
import projectService from '../../services/projectService';
import LoadingSpinner from '../common/LoadingSpinner';

const TaskList = (props) => {
  const [filters, setFilters] = useState({
    status: null,
    priority: null,
    assignee: null
  });

  const dispatch = useDispatch();
  const { tasks, loading } = useSelector(state => state.tasks);
  const [showForm, setShowForm] = useState(false);
  const [projectMembers, setProjectMembers] = useState([]);

  useEffect(() => {
    if (props && props.projectId) {
      dispatch(fetchTasksByProject(props.projectId));
    } else {
      dispatch(fetchTasks());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, props?.projectId]);

  // Filtrer les tâches
  const filteredTasks = tasks.filter(task => {
    if (filters.status && task.task_status !== filters.status) return false;
    if (filters.priority && task.task_priority !== filters.priority) return false;
    return true;
  });

  const openNewTask = async () => {
    if (props?.projectId) {
      try {
        const members = await projectService.getProjectMembers(props.projectId);
        setProjectMembers(members);
      } catch (err) {
        console.error('Erreur fetch membres projet:', err);
      }
    }
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    // refresh list after create/edit
    if (props?.projectId) dispatch(fetchTasksByProject(props.projectId));
    else dispatch(fetchTasks());
  };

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
        <button onClick={openNewTask} className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 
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

      <TaskForm
        isOpen={showForm}
        onClose={closeForm}
        projectMembers={projectMembers}
        projectId={props?.projectId}
      />
    </div>
  );
};

export default TaskList;