/**
 * Page TasksPage - Page liste des tâches
 */

import React from 'react';
import TaskList from '../components/tasks/TaskList';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const TasksPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <TaskList />
      </main>
      <Footer />
    </div>
  );
};

export default TasksPage;