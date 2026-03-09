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