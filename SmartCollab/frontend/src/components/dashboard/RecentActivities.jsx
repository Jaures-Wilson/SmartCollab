/**
 * Composant RecentActivities - Activités récentes avec Tailwind CSS
 */

import React from 'react';
import { useSelector } from 'react-redux';
import { formatRelativeTime } from '../../utils/formatters';

const RecentActivities = ({ activities = [] }) => {
  const { tasks } = useSelector(state => state.tasks);

  // Use provided activities if any, otherwise derive from tasks
  const derived = activities.length > 0 ? activities : (tasks || [])
    .slice()
    .sort((a, b) => {
      const ta = new Date(a.updated_at || a.created_at || a.start_date || 0).getTime();
      const tb = new Date(b.updated_at || b.created_at || b.start_date || 0).getTime();
      return tb - ta;
    })
    .slice(0, 6)
    .map((t) => ({
      id: t.task_id,
      user: t.assigned_to_name || (t.assigned_to && String(t.assigned_to)) || 'Système',
      action: t.task_status === 'Done' ? 'a terminé' : 'a mis à jour la tâche',
      target: t.task_name,
      time: new Date(t.updated_at || t.created_at || t.start_date || Date.now())
    }));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Activités récentes</h3>
      
      <div className="space-y-4">
        {derived.map(activity => (
          <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 dark:border-gray-700 last:border-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 
                           flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {String(activity.user).split(' ').map(n => n[0] || '').join('')}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-800 dark:text-gray-100">
                <span className="font-semibold">{activity.user}</span>
                {' '}{activity.action}{' '}
                <span className="font-semibold text-purple-600">{activity.target}</span>
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {formatRelativeTime ? formatRelativeTime(activity.time) : 'Il y a quelques heures'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivities;