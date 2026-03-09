/**
 * Composant ConfirmDialog - Dialog de confirmation avec Tailwind CSS
 */

import React from 'react';
import Modal from './Modal';

const ConfirmDialog = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = 'Confirmation',
  message = 'Êtes-vous sûr ?',
  confirmText = 'Confirmer',
  cancelText = 'Annuler',
  type = 'danger' // 'danger', 'warning', 'info'
}) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  // Styles selon le type
  const typeStyles = {
    danger: {
      icon: '⚠️',
      buttonClass: 'bg-red-600 hover:bg-red-700'
    },
    warning: {
      icon: '⚡',
      buttonClass: 'bg-orange-500 hover:bg-orange-600'
    },
    info: {
      icon: 'ℹ️',
      buttonClass: 'bg-blue-600 hover:bg-blue-700'
    }
  };

  const currentType = typeStyles[type];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="small">
      <div className="text-center space-y-6">
        {/* Icon */}
        <div className="text-6xl">
          {currentType.icon}
        </div>
        
        {/* Message */}
        <p className="text-lg text-gray-700 leading-relaxed">
          {message}
        </p>

        {/* Actions */}
        <div className="flex gap-3 justify-center pt-2">
          <button 
            className="px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg 
                       font-semibold hover:bg-gray-300 transition-colors"
            onClick={onClose}
          >
            {cancelText}
          </button>
          <button 
            className={`px-6 py-2.5 text-white rounded-lg font-semibold 
                       transition-colors ${currentType.buttonClass}`}
            onClick={handleConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;