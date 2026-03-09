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