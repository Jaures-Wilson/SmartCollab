/**
 * Composant ProjectDetails - Détails de projet avec Tailwind CSS
 */

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjectById, deleteProject } from '../../store/projectSlice';
import { formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner';
import ConfirmDialog from '../common/ConfirmDialog';
import ProjectForm from './ProjectForm';
import ProjectMembers from './ProjectMembers';
import TaskList from '../tasks/TaskList';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  
  const { currentProject, loading } = useSelector(state => state.projects);

  useEffect(() => {
    dispatch(fetchProjectById(id));
  }, [dispatch, id]);

  const handleDelete = async () => {
    try {
      await dispatch(deleteProject(id)).unwrap();
      navigate('/projects');
    } catch (err) {
      console.error('Erreur suppression:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!currentProject) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Projet non trouvé</h2>
        <button
          onClick={() => navigate('/projects')}
          className="text-purple-600 hover:text-purple-700 font-semibold"
        >
          ← Retour aux projets
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <button
              onClick={() => navigate('/projects')}
              className="text-purple-600 hover:text-purple-700 font-semibold mb-2 flex items-center gap-1"
            >
              <span>←</span> Retour aux projets
            </button>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {currentProject.project_name}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                📅 Début: {formatDate(currentProject.project_start_date)}
              </span>
              <span className="flex items-center gap-1">
                ⏰ Deadline: {formatDate(currentProject.client_deadline)}
              </span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setShowEditForm(true)}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg 
                         font-semibold hover:bg-purple-700 transition-colors
                         flex items-center gap-2"
            >
              <span>✏️</span> Modifier
            </button>
            <button
              onClick={() => setShowDeleteDialog(true)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg 
                         font-semibold hover:bg-red-700 transition-colors
                         flex items-center gap-2"
            >
              <span>🗑️</span> Supprimer
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'overview'
                  ? 'border-b-2 border-purple-600 text-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Vue d'ensemble
            </button>
            <button
              onClick={() => setActiveTab('members')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'members'
                  ? 'border-b-2 border-purple-600 text-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Membres
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'tasks'
                  ? 'border-b-2 border-purple-600 text-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Tâches
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-700 mb-2">Informations</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">ID:</span> {currentProject.project_id}</p>
                    <p><span className="font-medium">Statut:</span> En cours</p>
                    <p><span className="font-medium">Créé le:</span> {formatDate(currentProject.project_start_date)}</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-700 mb-2">Progression</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Tâches complétées</span>
                      <span className="font-bold">5 / 10</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500" style={{ width: '50%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'members' && (
            <ProjectMembers projectId={currentProject.project_id} />
          )}

          {activeTab === 'tasks' && (
            <div>
              <TaskList projectId={currentProject.project_id} />
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showEditForm && (
        <ProjectForm
          isOpen={showEditForm}
          onClose={() => setShowEditForm(false)}
          project={currentProject}
        />
      )}

      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDelete}
        title="Supprimer le projet"
        message={`Êtes-vous sûr de vouloir supprimer "${currentProject.project_name}" ? Cette action est irréversible.`}
        type="danger"
        confirmText="Supprimer"
      />
    </div>
  );
};

export default ProjectDetails;