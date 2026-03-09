/**
 * Composant ProjectCard - Carte de projet avec Tailwind CSS
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDate, calculateProgress } from '../../utils/helpers';

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/projects/${project.project_id}`);
  };

  // Calculer la progression si les données sont disponibles
  const totalTasks = project.tasks_count || project.total_tasks || 0;
  const completed = project.completed_tasks || project.tasks_completed || 0;
  const progress = totalTasks > 0 ? Math.round((completed / totalTasks) * 100) : 0;

  // Vérifier si proche de la deadline
  const deadline = new Date(project.client_deadline);
  const today = new Date();
  const daysRemaining = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
  const isUrgent = daysRemaining <= 7 && daysRemaining > 0;
  const isOverdue = daysRemaining < 0;

  return (
    <div 
      onClick={handleClick}
      className="bg-white rounded-xl shadow-md hover:shadow-xl 
                 transition-all duration-300 cursor-pointer
                 border border-gray-100 overflow-hidden
                 hover:-translate-y-1"
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold text-gray-900 flex-1">
            {project.project_name}
          </h3>
          {isOverdue && (
            <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
              En retard
            </span>
          )}
          {isUrgent && !isOverdue && (
            <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full">
              Urgent
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-6 space-y-4">
        {/* Dates */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-500">📅 Début:</span>
            <span className="font-medium text-gray-700">
              {formatDate(project.project_start_date)}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-500">⏰ Deadline:</span>
            <span className={`font-medium ${isOverdue ? 'text-red-600' : 'text-gray-700'}`}>
              {formatDate(project.client_deadline)}
            </span>
          </div>
        </div>

        {/* Progression */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">📊 Progression:</span>
            <span className="font-bold text-purple-600">{progress}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 
                         transition-all duration-500 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
        <button className="text-purple-600 font-semibold hover:text-purple-700 
                           transition-colors text-sm flex items-center gap-1">
          Voir détails
          <span>→</span>
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;