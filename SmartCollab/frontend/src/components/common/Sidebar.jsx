/**
 * Composant Sidebar - Barre latérale avec Tailwind CSS
 */

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProjects } from '../../store/projectSlice';
import { calculateProgress } from '../../utils/helpers';

const Sidebar = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { projects, loading } = useSelector(state => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  // Prendre les 5 derniers projets
  const recentProjects = projects.slice(0, 5);

  return (
    <>
      {/* Overlay pour mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-16 left-0 h-[calc(100vh-4rem)] w-80 
        bg-white shadow-xl z-40 overflow-y-auto
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:h-auto
      `}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Projets récents</h2>
            <button 
              className="md:hidden text-gray-500 hover:text-gray-700 text-2xl"
              onClick={onClose}
            >
              ×
            </button>
          </div>

          {/* Bouton nouveau projet */}
          <Link 
            to="/projects/new" 
            className="flex items-center justify-center gap-2 w-full py-3 px-4 
                       bg-gradient-to-r from-purple-600 to-indigo-600 
                       text-white rounded-lg font-semibold
                       hover:from-purple-700 hover:to-indigo-700
                       transition-all transform hover:scale-105 shadow-md"
          >
            <span className="text-xl">+</span>
            <span>Nouveau projet</span>
          </Link>

          {/* Liste des projets */}
          <div className="mt-6 space-y-3">
            {loading && (
              <p className="text-center text-gray-500 py-8">Chargement...</p>
            )}
            
            {!loading && recentProjects.length === 0 && (
              <p className="text-center text-gray-500 py-8">Aucun projet</p>
            )}

            {!loading && recentProjects.map(project => (
              <Link
                key={project.project_id}
                to={`/projects/${project.project_id}`}
                className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 
                           transition-colors border border-gray-200"
                onClick={onClose}
              >
                <div className="mb-3">
                  <h3 className="font-semibold text-gray-800 mb-1">
                    {project.project_name}
                  </h3>
                  <span className="text-sm text-gray-600">
                    📅 Deadline: {new Date(project.client_deadline).toLocaleDateString('fr-FR')}
                  </span>
                </div>
                
                {/* Barre de progression */}
                <div className="space-y-1">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 
                                 transition-all duration-300"
                      style={{ width: `${calculateProgress(5, 10)}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-semibold text-purple-600">
                    50%
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <Link 
              to="/projects" 
              className="text-purple-600 hover:text-purple-700 font-semibold 
                         flex items-center justify-center gap-1"
              onClick={onClose}
            >
              Voir tous les projets
              <span>→</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;