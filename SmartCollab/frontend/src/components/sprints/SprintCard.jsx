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