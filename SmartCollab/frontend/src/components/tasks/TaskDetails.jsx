import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTaskById, updateTask, deleteTask } from '../../store/taskSlice';
import { formatDate } from '../../utils/helpers';
import { TASK_STATUSES } from '../../utils/constants';
import LoadingSpinner from '../common/LoadingSpinner';
import ConfirmDialog from '../common/ConfirmDialog';
import TaskForm from './TaskForm';
import AIRiskBadge from './AIRiskBadge';

/**
 * Composant TaskDetails - Détails complets d'une tâche avec Tailwind CSS
 */


const TaskDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const [activeTab, setActiveTab] = useState('overview');
    const [showEditForm, setShowEditForm] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [newComment, setNewComment] = useState('');
    
    const { currentTask, loading } = useSelector(state => state.tasks);

    useEffect(() => {
        dispatch(fetchTaskById(id));
    }, [dispatch, id]);

    const handleStatusChange = async (newStatus) => {
        try {
            await dispatch(updateTask({
                taskId: id,
                data: { task_status: newStatus }
            })).unwrap();
            setShowStatusDropdown(false);
        } catch (err) {
            console.error('Erreur lors du changement de statut:', err);
        }
    };

    const handleDelete = async () => {
        try {
            await dispatch(deleteTask(id)).unwrap();
            navigate('/tasks');
        } catch (err) {
            console.error('Erreur suppression:', err);
        }
    };

    const handleAddComment = async () => {
        if (!newComment.trim()) return;
        
        try {
            // TODO: Ajouter l'API pour les commentaires
            setNewComment('');
        } catch (err) {
            console.error('Erreur ajout commentaire:', err);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <LoadingSpinner size="large" />
            </div>
        );
    }

    if (!currentTask) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-16 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Tâche non trouvée</h2>
                <button
                    onClick={() => navigate('/tasks')}
                    className="text-purple-600 hover:text-purple-700 font-semibold"
                >
                    ← Retour aux tâches
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                        <button
                            onClick={() => navigate('/tasks')}
                            className="text-purple-600 hover:text-purple-700 font-semibold mb-2 flex items-center gap-1"
                        >
                            <span>←</span> Retour aux tâches
                        </button>
                        <h1 className="text-3xl font-bold text-gray-900 mb-3">
                            {currentTask.task_name}
                        </h1>
                        
                        <div className="flex flex-wrap gap-3 items-center">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                currentTask.task_status === 'Done' 
                                    ? 'bg-green-100 text-green-700'
                                    : currentTask.task_status === 'In Progress'
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-gray-100 text-gray-700'
                            }`}>
                                {currentTask.task_status}
                            </span>
                            
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                currentTask.priority_level === 1 ? 'bg-gray-100 text-gray-700'
                                : currentTask.priority_level === 2 ? 'bg-yellow-100 text-yellow-700'
                                : currentTask.priority_level === 3 ? 'bg-orange-100 text-orange-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                                Priorité: {currentTask.priority_level}/5
                            </span>

                            {currentTask.ai_risk_score !== undefined && (
                                <AIRiskBadge riskScore={currentTask.ai_risk_score} />
                            )}
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-4">
                            <span className="flex items-center gap-1">
                                📅 Créée le: {formatDate(currentTask.creation_date)}
                            </span>
                            <span className="flex items-center gap-1">
                                ⏰ Échéance: {formatDate(currentTask.task_end_date)}
                            </span>
                        </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                        <button
                            onClick={() => setShowEditForm(true)}
                            className="px-4 py-2 bg-purple-600 text-white rounded-lg 
                                                 font-semibold hover:bg-purple-700 transition-colors
                                                 flex items-center gap-2 justify-center"
                        >
                            <span>✏️</span> Modifier
                        </button>
                        
                        <div className="relative">
                            <button
                                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg
                                                     font-semibold hover:bg-blue-700 transition-colors
                                                     flex items-center gap-2 justify-center w-full"
                            >
                                <span>📊</span> Changer statut
                            </button>
                            
                            {showStatusDropdown && (
                                <div className="absolute top-full mt-2 right-0 bg-white border border-gray-200 
                                                            rounded-lg shadow-lg z-10 min-w-[180px]">
                                    {TASK_STATUSES.map(status => (
                                        <button
                                            key={status.value}
                                            onClick={() => handleStatusChange(status.value)}
                                            className="block w-full text-left px-4 py-2 hover:bg-gray-100 
                                                             first:rounded-t-lg last:rounded-b-lg transition-colors"
                                        >
                                            <span className={`inline-block w-3 h-3 rounded-full mr-2`}
                                                        style={{ backgroundColor: status.color }}></span>
                                            {status.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        
                        <button
                            onClick={() => setShowDeleteDialog(true)}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg 
                                                 font-semibold hover:bg-red-700 transition-colors
                                                 flex items-center gap-2 justify-center"
                        >
                            <span>🗑️</span> Supprimer
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="border-b border-gray-200">
                    <div className="flex flex-wrap">
                        {['overview', 'times', 'comments', 'history'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-4 font-semibold transition-colors ${
                                    activeTab === tab
                                        ? 'border-b-2 border-purple-600 text-purple-600'
                                        : 'text-gray-600 hover:text-gray-800'
                                }`}
                            >
                                {tab === 'overview' && 'Vue d\'ensemble'}
                                {tab === 'times' && 'Temps'}
                                {tab === 'comments' && 'Commentaires'}
                                {tab === 'history' && 'Historique'}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="p-6">
                    {/* TAB: Overview */}
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                {/* Informations générales */}
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h3 className="font-semibold text-gray-700 mb-3">Informations</h3>
                                    <div className="space-y-2 text-sm">
                                        <p><span className="font-medium">ID de tâche:</span> {currentTask.task_id}</p>
                                        <p><span className="font-medium">Type:</span> {currentTask.task_type}</p>
                                        <p><span className="font-medium">Sprint:</span> {currentTask.sprint_id || 'Non assigné'}</p>
                                        <p><span className="font-medium">Projet:</span> {currentTask.project_id}</p>
                                    </div>
                                </div>

                                {/* Assignation et risque ML */}
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h3 className="font-semibold text-gray-700 mb-3">Assignation & Risque</h3>
                                    <div className="space-y-2">
                                        <div>
                                            <p className="text-sm font-medium text-gray-600">Assigné à:</p>
                                            <p className="text-sm mt-1">
                                                {currentTask.user_id ? `Utilisateur #${currentTask.user_id}` : 'Non assigné'}
                                            </p>
                                        </div>
                                        
                                        {currentTask.ai_recommended_assignee && (
                                            <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded">
                                                <p className="text-xs font-medium text-blue-700">💡 Recommandation IA:</p>
                                                <p className="text-sm text-blue-600 mt-1">
                                                    Utilisateur #{currentTask.ai_recommended_assignee}
                                                </p>
                                            </div>
                                        )}

                                        {currentTask.ai_risk_score !== undefined && (
                                            <div className="mt-3">
                                                <p className="text-sm font-medium text-gray-600 mb-2">Score de risque IA:</p>
                                                <div className="flex items-center gap-3">
                                                    <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                                                        <div 
                                                            className="h-full bg-gradient-to-r from-red-500 to-orange-500"
                                                            style={{ width: `${(currentTask.ai_risk_score * 100)}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className="text-sm font-bold">
                                                        {(currentTask.ai_risk_score * 100).toFixed(1)}%
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            {currentTask.task_description && (
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h3 className="font-semibold text-gray-700 mb-2">Description</h3>
                                    <p className="text-sm text-gray-700 whitespace-pre-wrap">
                                        {currentTask.task_description}
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* TAB: Times */}
                    {activeTab === 'times' && (
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-4">Temps estimé</h3>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Heures estimées:</p>
                                        <p className="text-2xl font-bold text-purple-600">
                                            {currentTask.estimated_hours || 0} h
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Difficulté estimée:</p>
                                        <p className="text-lg font-semibold text-gray-700">
                                            {currentTask.estimated_difficulty}/5
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-4">Temps réel</h3>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Heures consommées:</p>
                                        <p className="text-2xl font-bold text-blue-600">
                                            {currentTask.actual_hours || 0} h
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Déviation:</p>
                                        <p className={`text-lg font-semibold ${
                                            (currentTask.actual_hours || 0) > (currentTask.estimated_hours || 0)
                                                ? 'text-red-600'
                                                : 'text-green-600'
                                        }`}>
                                            {((currentTask.actual_hours || 0) - (currentTask.estimated_hours || 0)).toFixed(1)} h
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB: Comments */}
                    {activeTab === 'comments' && (
                        <div className="space-y-6">
                            {/* Ajouter commentaire */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-gray-700 mb-3">Ajouter un commentaire</h3>
                                <div className="space-y-3">
                                    <textarea
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        placeholder="Écrivez votre commentaire..."
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                                                         focus:outline-none focus:ring-2 focus:ring-purple-500
                                                         resize-none h-24"
                                    />
                                    <div className="flex gap-2 justify-end">
                                        <button
                                            onClick={() => setNewComment('')}
                                            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg
                                                             hover:bg-gray-100 transition-colors"
                                        >
                                            Annuler
                                        </button>
                                        <button
                                            onClick={handleAddComment}
                                            disabled={!newComment.trim()}
                                            className="px-4 py-2 bg-purple-600 text-white rounded-lg
                                                             hover:bg-purple-700 disabled:bg-gray-400 transition-colors"
                                        >
                                            Poster
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Liste des commentaires */}
                            <div className="space-y-3">
                                <h3 className="font-semibold text-gray-700">Commentaires</h3>
                                {currentTask.comments && currentTask.comments.length > 0 ? (
                                    currentTask.comments.map(comment => (
                                        <div key={comment.comment_id} className="bg-gray-50 p-4 rounded-lg">
                                            <div className="flex items-start justify-between mb-2">
                                                <p className="font-semibold text-gray-900">{comment.author_name}</p>
                                                <p className="text-xs text-gray-500">{formatDate(comment.created_at)}</p>
                                            </div>
                                            <p className="text-sm text-gray-700">{comment.comment_text}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-center text-gray-500 py-4">Aucun commentaire pour le moment</p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* TAB: History */}
                    {activeTab === 'history' && (
                        <div className="space-y-3">
                            <h3 className="font-semibold text-gray-700 mb-4">Historique des modifications</h3>
                            {currentTask.history && currentTask.history.length > 0 ? (
                                <div className="space-y-2">
                                    {currentTask.history.map((entry, index) => (
                                        <div key={index} className="flex gap-4 pb-4 border-b border-gray-200 last:border-0">
                                            <div className="text-xs text-gray-500 whitespace-nowrap pt-1">
                                                {formatDate(entry.change_date)}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-900">{entry.change_type}</p>
                                                <p className="text-xs text-gray-600 mt-1">
                                                    {entry.old_value && (
                                                        <>
                                                            <span className="line-through">{entry.old_value}</span>
                                                            <span className="mx-2">→</span>
                                                        </>
                                                    )}
                                                    <span className="font-semibold">{entry.new_value}</span>
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center text-gray-500 py-4">Aucune modification enregistrée</p>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Modals */}
            {showEditForm && (
                <TaskForm
                    isOpen={showEditForm}
                    onClose={() => setShowEditForm(false)}
                    task={currentTask}
                />
            )}

            <ConfirmDialog
                isOpen={showDeleteDialog}
                onClose={() => setShowDeleteDialog(false)}
                onConfirm={handleDelete}
                title="Supprimer la tâche"
                message={`Êtes-vous sûr de vouloir supprimer "${currentTask.task_name}" ? Cette action est irréversible.`}
                type="danger"
                confirmText="Supprimer"
            />
        </div>
    );
};

export default TaskDetails;