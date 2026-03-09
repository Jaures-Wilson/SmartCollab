/**
 * Page ProjectsPage - Page liste des projets
 */

import React from 'react';
import ProjectList from '../components/projects/ProjectList';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const ProjectsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <ProjectList />
      </main>
      <Footer />
    </div>
  );
};

export default ProjectsPage;