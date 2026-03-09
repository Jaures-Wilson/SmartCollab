/**
 * Composant LoadingSpinner - Spinner de chargement avec Tailwind CSS
 */

import React from 'react';

const LoadingSpinner = ({ size = 'medium', color = 'purple' }) => {
  // Tailles
  const sizes = {
    small: 'w-5 h-5',
    medium: 'w-10 h-10',
    large: 'w-16 h-16'
  };

  // Couleurs
  const colors = {
    purple: 'border-purple-600',
    blue: 'border-blue-600',
    green: 'border-green-600',
    white: 'border-white'
  };

  return (
    <div className="flex items-center justify-center">
      <div className={`
        ${sizes[size]}
        border-4 
        ${colors[color]}
        border-t-transparent
        rounded-full 
        animate-spin
      `}></div>
    </div>
  );
};

export default LoadingSpinner;