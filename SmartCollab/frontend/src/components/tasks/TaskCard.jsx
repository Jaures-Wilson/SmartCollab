/**
 * Composant TaskCard - Carte de tâche avec Tailwind CSS
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../../utils/helpers';

const TaskCard = ({ task }) => {
  const navigate = useNavigate();

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', String(task.task_id));
    // mark allowed effect
    e.dataTransfer.effectAllowed = 'move';
  };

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
      draggable
      onDragStart={handleDragStart}
      onClick={() => navigate(`/tasks/${task.task_id}`)}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg 
                 transition-all duration-300 cursor-pointer p-4
                 border border-gray-100 dark:border-gray-700 hover:border-purple-300"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">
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