import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { createTask, updateTask } from '../../store/taskSlice';
import mlService from '../../services/mlService';
import sprintService from '../../services/sprintService';
import { TASK_TYPES, TASK_PRIORITIES } from '../../utils/constants';
import { isFutureDate } from '../../utils/validators';
import Modal from '../common/Modal';
import ErrorMessage from '../common/ErrorMessage';
import LoadingSpinner from '../common/LoadingSpinner';
import AIRiskBadge from './AIRiskBadge';

/**
 * Composant TaskForm - Formulaire de création/édition de tâche avec prédiction ML
 */


const TaskForm = ({ 
    isOpen, 
    onClose, 
    task = null, 
    projectMembers = [],
    projectId 
}) => {
    const isEditMode = !!task;
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        task_name: '',
        description: '',
        task_type: 'Feature Development',
        task_complexity: 3,
        required_experience_level: 3,
        task_priority: 3,
        estimated_time_hours: 8,
        start_date: '',
        end_date: '',
        assigned_to: '',
        sprint_id: null
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [riskPrediction, setRiskPrediction] = useState(null);
    const [aiSuggestion, setAiSuggestion] = useState(null);
    const [predictingRisk, setPredictingRisk] = useState(false);
    const [sprints, setSprints] = useState([]);

    // Pré-remplir en mode édition
    useEffect(() => {
        if (task) {
            setFormData({
                task_name: task.task_name,
                description: task.description || '',
                task_type: task.task_type,
                task_complexity: task.task_complexity,
                required_experience_level: task.required_experience_level,
                task_priority: task.task_priority,
                estimated_time_hours: task.estimated_time_hours,
                start_date: task.start_date,
                end_date: task.end_date,
                assigned_to: task.assigned_to || '',
                sprint_id: task.sprint_id || null
            });
        }
    }, [task]);

    // Charger les sprints du projet
    useEffect(() => {
        const loadSprints = async () => {
            if (projectId) {
                try {
                    const projectSprints = await sprintService.getSprintsByProject(projectId);
                    setSprints(projectSprints || []);
                    
                    // Set default sprint (first one) if not in edit mode
                    if (!isEditMode && projectSprints && projectSprints.length > 0 && !formData.sprint_id) {
                        setFormData(prev => ({
                            ...prev,
                            sprint_id: projectSprints[0].sprint_id
                        }));
                    }
                } catch (err) {
                    console.error('Erreur fetch sprints:', err);
                }
            }
        };
        
        loadSprints();
    }, [projectId, isEditMode]);

    // Prédire le risque en temps réel (debounced)
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (formData.task_name && formData.task_complexity && formData.estimated_time_hours) {
                try {
                    setPredictingRisk(true);
                    const prediction = await mlService.predictTaskRisk({
                        task_name: formData.task_name,
                        description: formData.description,
                        task_type: formData.task_type,
                        task_complexity: formData.task_complexity,
                        required_experience_level: formData.required_experience_level,
                        task_priority: formData.task_priority,
                        estimated_time_hours: formData.estimated_time_hours,
                        start_date: formData.start_date,
                        end_date: formData.end_date
                    });
                    setRiskPrediction(prediction);

                    // Suggestion d'assigné basée sur l'IA
                    if (projectMembers.length > 0) {
                        const suggestion = await mlService.suggestAssignee({
                            task_complexity: formData.task_complexity,
                            required_experience_level: formData.required_experience_level,
                            task_type: formData.task_type,
                            members: projectMembers
                        });
                        setAiSuggestion(suggestion);
                    }
                } catch (err) {
                    console.error('Erreur prédiction ML:', err);
                } finally {
                    setPredictingRisk(false);
                }
            }
        }, 800);

        return () => clearTimeout(timer);
    }, [formData.task_name, formData.task_type, formData.task_complexity, formData.required_experience_level, formData.task_priority, formData.estimated_time_hours, formData.description, projectMembers, formData.start_date, formData.end_date]);

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) : value
        }));

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSliderChange = (name, value) => {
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

    const handleSuggestedAssignee = () => {
        if (aiSuggestion?.user_id) {
            setFormData(prev => ({
                ...prev,
                assigned_to: aiSuggestion.user_id
            }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.task_name || formData.task_name.trim().length < 3) {
            newErrors.task_name = 'Nom de la tâche requis (min 3 caractères)';
        }

        if (!formData.task_type) {
            newErrors.task_type = 'Type de tâche requis';
        }

        if (!formData.start_date) {
            newErrors.start_date = 'Date de début requise';
        }

        if (formData.end_date && !isFutureDate(formData.end_date)) {
            newErrors.end_date = 'La date de fin doit être dans le futur';
        }

        if (formData.start_date && formData.end_date) {
            const start = new Date(formData.start_date);
            const end = new Date(formData.end_date);
            if (end <= start) {
                newErrors.end_date = 'La date de fin doit être après la date de début';
            }
        }

        if (formData.estimated_time_hours <= 0) {
            newErrors.estimated_time_hours = 'Le temps estimé doit être supérieur à 0';
        }

        if (!formData.assigned_to) {
            newErrors.assigned_to = 'Un assigné est requis';
        }

        if (projectId && !formData.sprint_id) {
            newErrors.sprint_id = 'Un sprint est requis';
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
            // Transformer les données pour correspondre à l'API backend
            const apiData = {
                task_name: formData.task_name,
                description: formData.description,
                task_type: formData.task_type,
                task_complexity: formData.task_complexity,
                required_experience_level: formData.required_experience_level,
                task_priority: formData.task_priority,
                estimated_time_hours: formData.estimated_time_hours,
                start_date: formData.start_date,
                user_id: parseInt(formData.assigned_to), // Mapper assigned_to → user_id
                project_id: projectId, // Mapper projectId → project_id
                sprint_id: formData.sprint_id // Inclure sprint_id
            };

            // end_date est optionnel
            if (formData.end_date) {
                apiData.end_date = formData.end_date;
            }

            if (isEditMode) {
                await dispatch(updateTask({
                    taskId: task.task_id,
                    taskData: apiData,
                    projectId
                })).unwrap();
            } else {
                await dispatch(createTask(apiData)).unwrap();
            }

            onClose();
        } catch (err) {
            setError(err.message || 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    const getPriorityLabel = (value) => {
        const priorities = {
            1: 'Très basse',
            2: 'Basse',
            3: 'Normale',
            4: 'Haute',
            5: 'Critique'
        };
        return priorities[value] || 'Normale';
    };

    const getComplexityLabel = (value) => {
        const labels = {
            1: 'Très simple',
            2: 'Simple',
            3: 'Moyen',
            4: 'Complexe',
            5: 'Très complexe',
            6: 'Extrêmement complexe',
            7: 'Mission impossible'
        };
        return labels[value] || 'Moyen';
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={isEditMode ? 'Modifier la tâche' : 'Nouvelle tâche'}
            size="large"
        >
            {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

            <form onSubmit={handleSubmit} className="space-y-6 max-h-[80vh] overflow-y-auto">
                {/* Affichage du risque prédit */}
                {riskPrediction && (
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-blue-900">Analyse de risque IA</p>
                                <p className="text-sm text-blue-700 mt-1">
                                    Risque de retard: <strong>{(riskPrediction.risk_score * 100).toFixed(1)}%</strong>
                                </p>
                            </div>
                            <AIRiskBadge riskScore={riskPrediction.risk_score} />
                        </div>
                    </div>
                )}

                {/* Suggestion d'assigné */}
                {aiSuggestion && (
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-green-900">Suggestion IA</p>
                                <p className="text-sm text-green-700 mt-1">
                                    Meilleur candidat: <strong>{aiSuggestion.user_name}</strong>
                                    <span className="text-xs ml-2">Compatibilité: {(aiSuggestion.compatibility_score * 100).toFixed(0)}%</span>
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={handleSuggestedAssignee}
                                className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                            >
                                Appliquer
                            </button>
                        </div>
                    </div>
                )}

                {/* Nom de la tâche */}
                <div className="space-y-2">
                    <label htmlFor="task_name" className="block text-sm font-semibold text-gray-700">
                        Nom de la tâche *
                    </label>
                    <input
                        type="text"
                        id="task_name"
                        name="task_name"
                        value={formData.task_name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors ${
                            errors.task_name ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Ex: Implémenter la connexion OAuth"
                    />
                    {errors.task_name && (
                        <p className="text-red-600 text-sm font-medium">{errors.task_name}</p>
                    )}
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <label htmlFor="description" className="block text-sm font-semibold text-gray-700">
                        Description
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
                        placeholder="Détails de la tâche..."
                    />
                </div>

                {/* Type et Priorité */}
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label htmlFor="task_type" className="block text-sm font-semibold text-gray-700">
                            Type de tâche *
                        </label>
                        <select
                            id="task_type"
                            name="task_type"
                            value={formData.task_type}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors ${
                                errors.task_type ? 'border-red-500' : 'border-gray-300'
                            }`}
                        >
                            {TASK_TYPES.map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                        {errors.task_type && (
                            <p className="text-red-600 text-sm font-medium">{errors.task_type}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Priorité: <span className="text-purple-600">{getPriorityLabel(formData.task_priority)}</span>
                        </label>
                        <input
                            type="range"
                            name="task_priority"
                            min="1"
                            max="5"
                            value={formData.task_priority}
                            onChange={(e) => handleSliderChange('task_priority', parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>Très basse</span>
                            <span>Critique</span>
                        </div>
                    </div>
                </div>

                {/* Sprint */}
                {projectId && (
                    <div className="space-y-2">
                        <label htmlFor="sprint_id" className="block text-sm font-semibold text-gray-700">
                            Sprint *
                        </label>
                        <select
                            id="sprint_id"
                            name="sprint_id"
                            value={formData.sprint_id || ''}
                            onChange={(e) => handleChange({target: {name: 'sprint_id', value: parseInt(e.target.value), type: 'number'}})}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
                        >
                            <option value="">Sélectionner un sprint...</option>
                            {sprints.map(sprint => (
                                <option key={sprint.sprint_id} value={sprint.sprint_id}>
                                    {sprint.sprint_name}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {/* Complexité et Expérience requise */}
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Complexité: <span className="text-purple-600">{getComplexityLabel(formData.task_complexity)}</span>
                        </label>
                        <input
                            type="range"
                            name="task_complexity"
                            min="1"
                            max="7"
                            value={formData.task_complexity}
                            onChange={(e) => handleSliderChange('task_complexity', parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>1 - Très simple</span>
                            <span>7 - Mission impossible</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Expérience requise: <span className="text-purple-600">{formData.required_experience_level}/10</span>
                        </label>
                        <input
                            type="range"
                            name="required_experience_level"
                            min="1"
                            max="10"
                            value={formData.required_experience_level}
                            onChange={(e) => handleSliderChange('required_experience_level', parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>Débutant</span>
                            <span>Expert</span>
                        </div>
                    </div>
                </div>

                {/* Temps estimé */}
                <div className="space-y-2">
                    <label htmlFor="estimated_time_hours" className="block text-sm font-semibold text-gray-700">
                        Temps estimé (heures) *
                    </label>
                    <input
                        type="number"
                        id="estimated_time_hours"
                        name="estimated_time_hours"
                        min="0.5"
                        step="0.5"
                        value={formData.estimated_time_hours}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors ${
                            errors.estimated_time_hours ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.estimated_time_hours && (
                        <p className="text-red-600 text-sm font-medium">{errors.estimated_time_hours}</p>
                    )}
                </div>

                {/* Dates */}
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label htmlFor="start_date" className="block text-sm font-semibold text-gray-700">
                            Date de début *
                        </label>
                        <input
                            type="date"
                            id="start_date"
                            name="start_date"
                            value={formData.start_date}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors ${
                                errors.start_date ? 'border-red-500' : 'border-gray-300'
                            }`}
                        />
                        {errors.start_date && (
                            <p className="text-red-600 text-sm font-medium">{errors.start_date}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="end_date" className="block text-sm font-semibold text-gray-700">
                            Date de fin (optionnel)
                        </label>
                        <input
                            type="date"
                            id="end_date"
                            name="end_date"
                            value={formData.end_date}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors ${
                                errors.end_date ? 'border-red-500' : 'border-gray-300'
                            }`}
                        />
                        {errors.end_date && (
                            <p className="text-red-600 text-sm font-medium">{errors.end_date}</p>
                        )}
                    </div>
                </div>

                {/* Assigné */}
                <div className="space-y-2">
                    <label htmlFor="assigned_to" className="block text-sm font-semibold text-gray-700">
                        Assigner à *
                        {predictingRisk && <LoadingSpinner size="small" />}
                    </label>
                    <select
                        id="assigned_to"
                        name="assigned_to"
                        value={formData.assigned_to}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors ${
                            errors.assigned_to ? 'border-red-500' : 'border-gray-300'
                        }`}
                    >
                        <option value="">Sélectionner un membre...</option>
                        {projectMembers.map(member => (
                            <option key={member.user_id} value={member.user_id}>
                                {member.full_name}
                            </option>
                        ))}
                    </select>
                    {errors.assigned_to && (
                        <p className="text-red-600 text-sm font-medium">{errors.assigned_to}</p>
                    )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors disabled:opacity-50"
                    >
                        Annuler
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2"
                    >
                        {loading ? <LoadingSpinner size="small" color="white" /> : (isEditMode ? 'Enregistrer' : 'Créer')}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default TaskForm;