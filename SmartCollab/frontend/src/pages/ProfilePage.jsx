/**
 * Page ProfilePage - Page profil utilisateur
 */

import React from 'react';
import { useSelector } from 'react-redux';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import userService from '../services/userService';

const ProfilePage = () => {
  const { user } = useSelector(state => state.auth);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Mon Profil</h1>

          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            {/* Header avec avatar */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-8 text-white">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-white text-purple-600 
                               font-bold text-4xl flex items-center justify-center">
                  {user?.full_name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-3xl font-bold">{user?.full_name}</h2>
                  <p className="text-purple-100 mt-1">{user?.email}</p>
                </div>
              </div>
            </div>

            {/* Informations */}
            <div className="p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <p className="text-gray-900">{user?.email}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Téléphone
                  </label>
                  <p className="text-gray-900">{user?.phone_number || 'Non renseigné'}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Compétence principale
                  </label>
                  <p className="text-gray-900">{user?.primary_skill}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Niveau de maîtrise
                  </label>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
                        style={{ width: `${(user?.primary_skill_mastery_score || 0) * 10}%` }}
                      ></div>
                    </div>
                    <span className="font-bold text-purple-600">
                      {user?.primary_skill_mastery_score}/10
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Expérience
                  </label>
                  <p className="text-gray-900">
                    {user?.primary_skill_experience_months} mois
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Heures disponibles/semaine
                  </label>
                  <p className="text-gray-900">
                    {user?.weekly_sprint_available_hours}h
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <div className="flex gap-3">
                  <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 
                                   text-white rounded-lg font-semibold
                                   hover:from-purple-700 hover:to-indigo-700
                                   transition-all transform hover:scale-105">
                    Modifier mon profil
                  </button>
                  {!user?.is_active && (
                    <button
                      onClick={async () => {
                        try {
                          const res = await userService.reactivateUser(user.user_id);
                          if (res && res.user) {
                            localStorage.setItem('user', JSON.stringify(res.user));
                            // reload to refresh UI
                            window.location.reload();
                          }
                        } catch (err) {
                          console.error('Erreur réactivation', err);
                          alert(err?.error || 'Erreur lors de la réactivation');
                        }
                      }}
                      className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all"
                    >
                      Réactiver le compte
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;