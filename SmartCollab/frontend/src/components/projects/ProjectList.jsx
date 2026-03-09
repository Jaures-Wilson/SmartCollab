/**
 * Composant ProjectList - Liste de projets avec Tailwind CSS
 */

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects } from '../../store/projectSlice';
import ProjectCard from './ProjectCard';
import ProjectForm from './ProjectForm';
import LoadingSpinner from '../common/LoadingSpinner';

const ProjectList = () => {
  const [showForm, setShowForm] = useState(false);
  const dispatch = useDispatch();
  const { projects, loading } = useSelector(state => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mes Projets</h1>
          <p className="text-gray-600 mt-1">
            {projects.length} projet{projects.length !== 1 ? 's' : ''} actif{projects.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 
                     text-white font-semibold rounded-lg
                     hover:from-purple-700 hover:to-indigo-700
                     transition-all transform hover:scale-105 shadow-md
                     flex items-center gap-2 justify-center"
        >
          <span className="text-xl">+</span>
          <span>Nouveau Projet</span>
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <LoadingSpinner size="large" />
        </div>
      )}

      {/* Empty state */}
      {!loading && projects.length === 0 && (
        <div className="text-center py-20 space-y-6">
          <div className="text-8xl">📁</div>
          <h2 className="text-2xl font-bold text-gray-800">Aucun projet</h2>
          <p className="text-gray-600 max-w-md mx-auto">
            Créez votre premier projet pour commencer à organiser votre travail
          </p>
          <button 
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 
                       text-white font-semibold rounded-lg
                       hover:from-purple-700 hover:to-indigo-700
                       transition-all transform hover:scale-105 shadow-md
                       inline-flex items-center gap-2"
          >
            <span>Créer un projet</span>
          </button>
        </div>
      )}

      {/* Grid de projets */}
      {!loading && projects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <ProjectCard key={project.project_id} project={project} />
          ))}
        </div>
      )}

      {/* Modal formulaire */}
      {showForm && (
        <ProjectForm 
          isOpen={showForm}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default ProjectList;