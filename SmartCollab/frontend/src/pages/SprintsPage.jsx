/**
 * Page SprintsPage - Page liste des sprints
 */

import React from 'react';
import SprintList from '../components/sprints/SprintList';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const SprintsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <SprintList />
      </main>
      <Footer />
    </div>
  );
};

export default SprintsPage;