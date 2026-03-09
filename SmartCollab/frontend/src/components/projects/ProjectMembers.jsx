/**
 * Composant ProjectMembers - Membres du projet avec Tailwind CSS
 */

import React, { useEffect, useState } from 'react';
import projectService from '../../services/projectService';
import LoadingSpinner from '../common/LoadingSpinner';

const ProjectMembers = ({ projectId }) => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadMembers = async () => {
    setLoading(true);
    try {
      const data = await projectService.getProjectMembers(projectId);
      setMembers(data);
    } catch (err) {
      console.error(err);
      setError(err?.error || 'Impossible de charger les membres');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) loadMembers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  const handleRemove = async (userId) => {
    if (!confirm('Confirmer la suppression du membre ?')) return;
    try {
      await projectService.removeMember(projectId, userId);
      await loadMembers();
    } catch (err) {
      alert(err?.error || 'Erreur lors de la suppression du membre');
    }
  };

  const handleAdd = async () => {
    const userIdStr = prompt('Entrez l\'ID de l\'utilisateur à ajouter:');
    const userId = parseInt(userIdStr, 10);
    if (!userId) return alert('ID invalide');
    try {
      await projectService.addMember(projectId, userId);
      await loadMembers();
    } catch (err) {
      alert(err?.error || 'Erreur lors de l\'ajout du membre');
    }
  };

  if (loading) return <div className="py-8"><LoadingSpinner /></div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Membres de l'équipe ({members.length})</h3>
        <button onClick={handleAdd} className="px-4 py-2 bg-purple-600 text-white rounded-lg 
                           font-semibold hover:bg-purple-700 transition-colors
                           flex items-center gap-2 text-sm">
          <span>+</span> Ajouter
        </button>
      </div>

      <div className="grid gap-4">
        {members.map(member => (
          <div key={member.user_id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg 
                       hover:bg-gray-100 transition-colors">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 
                         text-white font-bold flex items-center justify-center text-lg">
              {member.full_name?.split(' ').map(n => n[0]).slice(0,2).join('').toUpperCase()}
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">{member.full_name}</h4>
              <p className="text-sm text-gray-600">{member.role || member.email}</p>
            </div>
            <button onClick={() => handleRemove(member.user_id)} className="text-red-600 hover:text-red-700 font-semibold text-sm">
              Retirer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectMembers;