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