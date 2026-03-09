/**
 * Composant ProjectForm - Formulaire de projet avec Tailwind CSS
 */

import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { createProject, updateProject } from '../../store/projectSlice';
import { isFutureDate } from '../../utils/validators';
import Modal from '../common/Modal';
import ErrorMessage from '../common/ErrorMessage';
import LoadingSpinner from '../common/LoadingSpinner';

const ProjectForm = ({ isOpen, onClose, project = null }) => {
  const isEditMode = !!project;
  
  const [formData, setFormData] = useState({
    project_name: '',
    project_start_date: '',
    client_deadline: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const dispatch = useDispatch();

  // Pré-remplir en mode édition
  useEffect(() => {
    if (project) {
      setFormData({
        project_name: project.project_name,
        project_start_date: project.project_start_date,
        client_deadline: project.client_deadline
      });
    }
  }, [project]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.project_name || formData.project_name.length < 3) {
      newErrors.project_name = 'Nom du projet requis (min 3 caractères)';
    }

    if (!formData.project_start_date) {
      newErrors.project_start_date = 'Date de début requise';
    }

    if (!formData.client_deadline) {
      newErrors.client_deadline = 'Deadline requise';
    } else if (!isFutureDate(formData.client_deadline)) {
      newErrors.client_deadline = 'La deadline doit être dans le futur';
    }

    // Vérifier que deadline > start_date
    if (formData.project_start_date && formData.client_deadline) {
      const start = new Date(formData.project_start_date);
      const end = new Date(formData.client_deadline);
      if (end <= start) {
        newErrors.client_deadline = 'La deadline doit être après la date de début';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);
    setError(null);

    try {
      if (isEditMode) {
        await dispatch(updateProject({
          projectId: project.project_id,
          projectData: formData
        })).unwrap();
      } else {
        await dispatch(createProject(formData)).unwrap();
      }
      
      onClose();
    } catch (err) {
      setError(err.error || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={isEditMode ? 'Modifier le projet' : 'Nouveau projet'}
      size="medium"
    >
      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nom du projet */}
        <div className="space-y-2">
          <label htmlFor="project_name" className="block text-sm font-semibold text-gray-700">
            Nom du projet *
          </label>
          <input
            type="text"
            id="project_name"
            name="project_name"
            value={formData.project_name}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border-2 
                       focus:outline-none focus:ring-2 focus:ring-purple-500
                       transition-colors
                       ${errors.project_name ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Ex: Nouveau site e-commerce"
          />
          {errors.project_name && (
            <p className="text-red-600 text-sm font-medium">{errors.project_name}</p>
          )}
        </div>

        {/* Dates */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="project_start_date" className="block text-sm font-semibold text-gray-700">
              Date de début *
            </label>
            <input
              type="date"
              id="project_start_date"
              name="project_start_date"
              value={formData.project_start_date}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border-2 
                         focus:outline-none focus:ring-2 focus:ring-purple-500
                         transition-colors
                         ${errors.project_start_date ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.project_start_date && (
              <p className="text-red-600 text-sm font-medium">{errors.project_start_date}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="client_deadline" className="block text-sm font-semibold text-gray-700">
              Deadline *
            </label>
            <input
              type="date"
              id="client_deadline"
              name="client_deadline"
              value={formData.client_deadline}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border-2 
                         focus:outline-none focus:ring-2 focus:ring-purple-500
                         transition-colors
                         ${errors.client_deadline ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.client_deadline && (
              <p className="text-red-600 text-sm font-medium">{errors.client_deadline}</p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
          <button 
            type="button" 
            onClick={onClose}
            disabled={loading}
            className="px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg 
                       font-semibold hover:bg-gray-300 transition-colors
                       disabled:opacity-50"
          >
            Annuler
          </button>
          <button 
            type="submit" 
            disabled={loading}
            className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 
                       text-white rounded-lg font-semibold
                       hover:from-purple-700 hover:to-indigo-700
                       disabled:opacity-50 transition-all
                       flex items-center gap-2"
          >
            {loading ? <LoadingSpinner size="small" color="white" /> : (isEditMode ? 'Enregistrer' : 'Créer')}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ProjectForm;