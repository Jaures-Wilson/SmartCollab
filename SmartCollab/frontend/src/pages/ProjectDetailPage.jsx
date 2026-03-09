/**
 * Page ProjectDetailsPage - Page détails d'un projet
 */

import React from 'react';
import ProjectDetails from '../components/projects/ProjectDetails';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const ProjectDetailsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <ProjectDetails />
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetailsPage;