import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchSprintsByProject } from '../../store/sprintSlice';
import SprintCard from './SprintCard';
import SprintForm from './SprintForm';
import LoadingSpinner from '../common/LoadingSpinner';

/**
 * Composant SprintList - Liste de sprints avec Tailwind CSS
 */


const SprintList = () => {
    const [showForm, setShowForm] = useState(false);
    const { projectId } = useParams();
    const dispatch = useDispatch();
    const { sprints, loading } = useSelector(state => state.sprints);

    useEffect(() => {
        if (projectId) {
            dispatch(fetchSprintsByProject(projectId));
        }
    }, [dispatch, projectId]);

    // Trier les sprints par date (plus récents en premier)
    const sortedSprints = [...sprints].sort((a, b) => {
        return new Date(b.sprint_start_date) - new Date(a.sprint_start_date);
    });

    // Déterminer le sprint actif (celui en cours)
    const getActiveSprint = () => {
        const today = new Date();
        return sprints.find(sprint => {
            const start = new Date(sprint.sprint_start_date);
            const end = new Date(sprint.sprint_end_date);
            return today >= start && today <= end;
        });
    };

    const activeSprint = getActiveSprint();

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <LoadingSpinner size="large" color="purple" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Sprints</h1>
                    <p className="text-gray-600 mt-2">
                        {sortedSprints.length} sprint{sortedSprints.length !== 1 ? 's' : ''}
                    </p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="mt-4 md:mt-0 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2"
                >
                    <span>+</span>
                    Créer un Sprint
                </button>
            </div>

            {/* Active Sprint Banner */}
            {activeSprint && (
                <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4 mb-8">
                    <h3 className="font-semibold text-blue-900 text-lg">
                        🚀 Sprint actif: {activeSprint.sprint_name}
                    </h3>
                    <p className="text-blue-800 text-sm mt-1">
                        Du {new Date(activeSprint.sprint_start_date).toLocaleDateString('fr-FR')} au{' '}
                        {new Date(activeSprint.sprint_end_date).toLocaleDateString('fr-FR')}
                    </p>
                </div>
            )}

            {/* Liste des sprints */}
            {sortedSprints.length > 0 ? (
                <div className="space-y-4">
                    {sortedSprints.map(sprint => (
                        <div
                            key={sprint.sprint_id}
                            className={`transition-all duration-200 ${
                                sprint.sprint_id === activeSprint?.sprint_id
                                    ? 'ring-2 ring-blue-500 ring-offset-2'
                                    : ''
                            }`}
                        >
                            <SprintCard
                                sprint={sprint}
                                isActive={sprint.sprint_id === activeSprint?.sprint_id}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow-md p-12 text-center">
                    <div className="text-6xl mb-4">📋</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Aucun sprint créé
                    </h3>
                    <p className="text-gray-600 mb-6">
                        Créez votre premier sprint pour organiser les tâches
                    </p>
                    <button
                        onClick={() => setShowForm(true)}
                        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200"
                    >
                        Créer un Sprint
                    </button>
                </div>
            )}

            {/* Sprint Form Modal */}
            <SprintForm
                isOpen={showForm}
                onClose={() => setShowForm(false)}
                projectId={projectId}
            />
        </div>
    );
};

export default SprintList;