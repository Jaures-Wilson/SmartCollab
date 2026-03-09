/**
 * Page TeamPage - Page équipe
 */

import React, { useEffect, useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import LoadingSpinner from '../components/common/LoadingSpinner';
import userService from '../services/userService';

const TeamPage = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const users = await userService.getAllUsers();
        if (mounted) setTeamMembers(users);
      } catch (err) {
        console.error(err);
        if (mounted) setError(err?.error || 'Erreur lors du chargement des membres');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Mon Équipe</h1>
            <p className="text-gray-600">{teamMembers.length} membres</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-8">
              <LoadingSpinner size="large" color="white" />
            </div>
          ) : error ? (
            <div className="text-red-500">{error}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map(member => (
                <div key={member.user_id} className="bg-white rounded-xl shadow-md hover:shadow-lg 
                                               transition-all duration-300 p-6 border border-gray-100">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 
                                   text-white font-bold text-3xl flex items-center justify-center mb-4">
                      {member.full_name?.split(' ').map(n => n[0]).slice(0,2).join('').toUpperCase()}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.full_name}</h3>
                    <p className="text-purple-600 font-semibold mb-3">{member.role}</p>
                    <a href={`mailto:${member.email}`} 
                       className="text-gray-600 hover:text-purple-600 transition-colors text-sm">
                      {member.email}
                    </a>
                    
                    <div className="flex gap-2 mt-4 w-full">
                      <a href={`mailto:${member.email}`} className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg 
                                         font-semibold hover:bg-purple-700 transition-colors text-sm text-center">Contacter</a>
                      <a href={`/users/${member.user_id}`} className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg 
                                         font-semibold hover:bg-gray-300 transition-colors text-sm text-center">Profil</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TeamPage;