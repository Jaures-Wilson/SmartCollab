/**
 * Page DashboardPage - Page d'accueil/dashboard
 */

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { fetchProjects } from '../store/projectSlice';
import { fetchTasks } from '../store/taskSlice';
import StatsCard from '../components/dashboard/StatsCard';
import PerformanceChart from '../components/dashboard/PerformanceChart';
import RecentActivities from '../components/dashboard/RecentActivities';
import TeamOverview from '../components/dashboard/TeamOverview';
import LoadingSpinner from '../components/common/LoadingSpinner';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { projects, loading: projectsLoading } = useSelector(state => state.projects);
  const { tasks, loading: tasksLoading } = useSelector(state => state.tasks);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
  }, [dispatch]);

  if (projectsLoading || tasksLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  // Calculer les statistiques
  const completedTasks = tasks.filter(t => t.task_status === 'Done').length;
  const inProgressTasks = tasks.filter(t => t.task_status === 'In Progress').length;

  const go = (path) => navigate(path);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">Dashboard</h1>
              <p className="text-gray-600 dark:text-gray-300">Bienvenue sur SmartCollab</p>
            </div>

            <div className="flex gap-2">
              <button onClick={() => go('/projects')} className="px-4 py-2 bg-white dark:bg-gray-800 border rounded-lg shadow-sm text-sm font-semibold text-gray-800 dark:text-gray-100">Projets</button>
              <button onClick={() => go('/tasks')} className="px-4 py-2 bg-white dark:bg-gray-800 border rounded-lg shadow-sm text-sm font-semibold text-gray-800 dark:text-gray-100">Tâches</button>
              <button onClick={() => go('/tasks/kanban')} className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg text-sm font-semibold">Vue Kanban</button>
              <button onClick={() => go('/team')} className="px-4 py-2 bg-white dark:bg-gray-800 border rounded-lg shadow-sm text-sm font-semibold text-gray-800 dark:text-gray-100">Équipe</button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Projets actifs"
              value={projects.length}
              icon="📁"
              color="#8b5cf6"
            />
            <StatsCard
              title="Tâches totales"
              value={tasks.length}
              icon="✓"
              color="#3b82f6"
            />
            <StatsCard
              title="Tâches terminées"
              value={completedTasks}
              icon="✓"
              color="#10b981"
            />
            <StatsCard
              title="En cours"
              value={inProgressTasks}
              icon="⚡"
              color="#f59e0b"
            />
          </div>

          {/* Charts et activités */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <PerformanceChart />
            </div>
            <div>
              <TeamOverview />
            </div>
          </div>

          {/* Activités récentes */}
          <div>
            <RecentActivities />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;