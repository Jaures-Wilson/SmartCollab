/**
 * Composant ErrorMessage - Message d'erreur avec Tailwind CSS
 */

import React from 'react';

const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4 mb-4 animate-slide-in">
      <div className="flex items-start gap-3">
        <span className="text-red-600 text-xl font-bold flex-shrink-0">⚠️</span>
        <div className="flex-1">
          <p className="text-red-800 font-medium">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-red-600 hover:text-red-800 text-2xl font-bold 
                       flex-shrink-0 w-6 h-6 flex items-center justify-center
                       hover:opacity-70 transition-opacity"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;