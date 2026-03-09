/**
 * Page TaskKanbanPage - Page vue Kanban
 */

import React from 'react';
import TaskKanban from '../components/tasks/TaskKanban';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const TaskKanbanPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <TaskKanban />
      </main>
      <Footer />
    </div>
  );
};

export default TaskKanbanPage;