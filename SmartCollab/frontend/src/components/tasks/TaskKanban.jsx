/**
 * Composant TaskKanban - Vue Kanban avec Tailwind CSS
 */

import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import TaskCard from './TaskCard';
import { fetchTasks, fetchTasksByProject, updateTaskStatus } from '../../store/taskSlice';

const TaskKanban = ({ projectId = null }) => {
  const dispatch = useDispatch();
  const { tasks } = useSelector(state => state.tasks);

  const columns = [
    { id: 'To Do', title: 'À faire', color: 'bg-gray-100' },
    { id: 'In Progress', title: 'En cours', color: 'bg-blue-100' },
    { id: 'Done', title: 'Terminé', color: 'bg-green-100' }
  ];

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.task_status === status);
  };

  useEffect(() => {
    if (projectId) dispatch(fetchTasksByProject(projectId));
    else dispatch(fetchTasks());
  }, [dispatch, projectId]);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (e, newStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    if (!taskId) return;
    try {
      // Map UI column names to backend canonical statuses
      const statusMap = {
        'To Do': 'Backlog',
        'In Progress': 'InProgress',
        'Done': 'Done'
      };
      const backendStatus = statusMap[newStatus] ?? newStatus;
      await dispatch(updateTaskStatus({ taskId: parseInt(taskId, 10), newStatus: backendStatus })).unwrap();
    } catch (err) {
      console.error('Erreur mise à jour statut:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">Vue Kanban</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(column => {
          const columnTasks = getTasksByStatus(column.id);
          
          return (
            <div key={column.id} className="flex flex-col">
              {/* Header de colonne */}
              <div className={`${column.color} rounded-t-lg px-4 py-3 border-b-4 border-gray-300`}>
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-gray-900">{column.title}</h2>
                  <span className="bg-white px-2 py-1 rounded-full text-sm font-bold text-gray-700">
                    {columnTasks.length}
                  </span>
                </div>
              </div>

              {/* Liste de tâches */}
              <div
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, column.id)}
                className="bg-gray-50 dark:bg-gray-900 rounded-b-lg p-4 space-y-3 min-h-[300px] md:min-h-[400px]"
              >
                {columnTasks.map(task => (
                  <TaskCard key={task.task_id} task={task} />
                ))}

                {columnTasks.length === 0 && (
                  <div className="text-center py-12 text-gray-400 dark:text-gray-400">
                    Aucune tâche
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TaskKanban;