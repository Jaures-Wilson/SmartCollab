/**
 * Composant TeamOverview - Vue d'ensemble de l'équipe avec Tailwind CSS
 */

import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import userService from '../../services/userService';

const TeamOverview = ({ projectId = null }) => {
  const { tasks } = useSelector(state => state.tasks);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const u = await userService.getAllUsers();
        if (mounted) setUsers(u || []);
      } catch (err) {
        if (mounted) setUsers([]);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  // Count tasks per user
  const counts = {};
  (tasks || []).forEach(t => {
    const id = t.assigned_to || 'unassigned';
    counts[id] = (counts[id] || 0) + 1;
  });

  // Merge user info
  const members = (users || []).map(u => ({
    id: u.user_id,
    name: u.full_name || u.username || 'Utilisateur',
    role: u.role || 'Membre',
    tasks: counts[u.user_id] || 0,
    avatar: (u.full_name || 'U').split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()
  }));

  // Add top unassigned if present
  if (counts['unassigned']) {
    members.push({ id: 'unassigned', name: 'Non assignées', role: '', tasks: counts['unassigned'], avatar: 'NA' });
  }

  // Show top 5
  const top = members.sort((a,b) => b.tasks - a.tasks).slice(0,5);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Équipe</h3>
      
      <div className="space-y-3">
        {top.map(member => (
          <div key={member.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 
                           text-white font-bold flex items-center justify-center text-lg">
              {member.avatar}
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100">{member.name}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{member.role}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-600">{member.tasks}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">tâches</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamOverview;