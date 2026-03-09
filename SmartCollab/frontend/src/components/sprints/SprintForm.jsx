import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { createSprint, updateSprint } from '../../store/sprintSlice';
//import { isFutureDate } from '../../utils/validators';
import Modal from '../common/Modal';
import ErrorMessage from '../common/ErrorMessage';
import LoadingSpinner from '../common/LoadingSpinner';

/**
 * Composant SprintForm - Formulaire de sprint avec Tailwind CSS
 */


const SprintForm = ({ isOpen, onClose, sprint = null, projectId = null, sprintNumber = 1 }) => {
    const isEditMode = !!sprint;
    
    const [formData, setFormData] = useState({
        sprint_name: '',
        sprint_start_date: '',
        sprint_end_date: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const dispatch = useDispatch();

    // Pré-remplir en mode édition ou générer nom par défaut
    useEffect(() => {
        if (sprint) {
            setFormData({
                sprint_name: sprint.sprint_name,
                sprint_start_date: sprint.sprint_start_date,
                sprint_end_date: sprint.sprint_end_date
            });
        } else {
            setFormData(prev => ({
                ...prev,
                sprint_name: `Sprint ${sprintNumber}`
            }));
        }
    }, [sprint, sprintNumber]);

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

    const calculateDuration = (startDate, endDate) => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.sprint_name || formData.sprint_name.trim().length === 0) {
            newErrors.sprint_name = 'Nom du sprint requis';
        }

        if (!formData.sprint_start_date) {
            newErrors.sprint_start_date = 'Date de début requise';
        }

        if (!formData.sprint_end_date) {
            newErrors.sprint_end_date = 'Date de fin requise';
        }

        // Vérifier que end_date > start_date
        if (formData.sprint_start_date && formData.sprint_end_date) {
            const start = new Date(formData.sprint_start_date);
            const end = new Date(formData.sprint_end_date);
            
            if (end <= start) {
                newErrors.sprint_end_date = 'La date de fin doit être après la date de début';
            } else {
                // Vérifier la durée (7-14 jours Scrum standard)
                const duration = calculateDuration(formData.sprint_start_date, formData.sprint_end_date);
                
                if (duration < 7) {
                    newErrors.sprint_end_date = 'Durée minimale: 7 jours';
                } else if (duration > 14) {
                    newErrors.sprint_end_date = 'Durée maximale: 14 jours';
                }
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
                await dispatch(updateSprint({
                    sprintId: sprint.sprint_id,
                    sprintData: {
                        sprint_name: formData.sprint_name,
                        sprint_start_date: formData.sprint_start_date,
                        sprint_end_date: formData.sprint_end_date
                    }
                })).unwrap();
            } else {
                // Transformer les données pour correspondre à l'API backend
                const apiData = {
                    sprint_name: formData.sprint_name,
                    sprint_start_date: formData.sprint_start_date,
                    sprint_end_date: formData.sprint_end_date,
                    project_id: projectId  // Ajouter project_id requis par le backend
                };
                
                await dispatch(createSprint(apiData)).unwrap();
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
            title={isEditMode ? 'Modifier le sprint' : 'Nouveau sprint'}
            size="medium"
        >
            {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nom du sprint */}
                <div className="space-y-2">
                    <label htmlFor="sprint_name" className="block text-sm font-semibold text-gray-700">
                        Nom du sprint *
                    </label>
                    <input
                        type="text"
                        id="sprint_name"
                        name="sprint_name"
                        value={formData.sprint_name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border-2 
                                             focus:outline-none focus:ring-2 focus:ring-purple-500
                                             transition-colors
                                             ${errors.sprint_name ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="Ex: Sprint 1 - Authentification"
                    />
                    {errors.sprint_name && (
                        <p className="text-red-600 text-sm font-medium">{errors.sprint_name}</p>
                    )}
                </div>

                {/* Dates */}
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label htmlFor="sprint_start_date" className="block text-sm font-semibold text-gray-700">
                            Date de début *
                        </label>
                        <input
                            type="date"
                            id="sprint_start_date"
                            name="sprint_start_date"
                            value={formData.sprint_start_date}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg border-2 
                                                 focus:outline-none focus:ring-2 focus:ring-purple-500
                                                 transition-colors
                                                 ${errors.sprint_start_date ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.sprint_start_date && (
                            <p className="text-red-600 text-sm font-medium">{errors.sprint_start_date}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="sprint_end_date" className="block text-sm font-semibold text-gray-700">
                            Date de fin *
                        </label>
                        <input
                            type="date"
                            id="sprint_end_date"
                            name="sprint_end_date"
                            value={formData.sprint_end_date}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg border-2 
                                                 focus:outline-none focus:ring-2 focus:ring-purple-500
                                                 transition-colors
                                                 ${errors.sprint_end_date ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.sprint_end_date && (
                            <p className="text-red-600 text-sm font-medium">{errors.sprint_end_date}</p>
                        )}
                    </div>
                </div>

                {/* Info durée */}
                {formData.sprint_start_date && formData.sprint_end_date && !errors.sprint_end_date && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <p className="text-sm text-blue-700">
                            <span className="font-semibold">Durée:</span> {calculateDuration(formData.sprint_start_date, formData.sprint_end_date)} jours
                            <span className="text-blue-500"> (Standard Scrum: 7-14 jours)</span>
                        </p>
                    </div>
                )}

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

export default SprintForm;