/**
 * Composant SuccessMessage - Message de succès avec Tailwind CSS
 */

import React from 'react';

const SuccessMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-4 mb-4 animate-slide-in">
      <div className="flex items-start gap-3">
        <span className="text-green-600 text-xl font-bold flex-shrink-0">✓</span>
        <div className="flex-1">
          <p className="text-green-800 font-medium">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-green-600 hover:text-green-800 text-2xl font-bold 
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

export default SuccessMessage;