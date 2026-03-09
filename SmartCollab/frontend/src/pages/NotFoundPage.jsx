/**
 * Page NotFoundPage - Page 404
 */

import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 
                    flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-9xl mb-6">🔍</div>
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <p className="text-2xl text-purple-100 mb-8">Page non trouvée</p>
        <Link
          to="/dashboard"
          className="inline-block px-8 py-4 bg-white text-purple-600 rounded-lg 
                     font-bold text-lg hover:bg-purple-50 transition-colors
                     transform hover:scale-105"
        >
          Retour au Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;