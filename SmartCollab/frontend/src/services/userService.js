/**
 * Service de gestion des utilisateurs
 */

import api from './api';

const userService = {
  /**
   * Récupère le profil de l'utilisateur connecté
   * @returns {Promise<Object>}
   */
  getCurrentUser: async () => {
    try {
      const response = await api.get('/users/me');
      return response.data.user;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Met à jour le profil de l'utilisateur
   * @param {Object} userData
   * @returns {Promise<Object>}
   */
  updateProfile: async (userData) => {
    try {
      const response = await api.put('/users/me', userData);
      
      // Mettre à jour localStorage aussi
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère tous les utilisateurs
   * @returns {Promise<Array>}
   */
  getAllUsers: async () => {
    try {
      const response = await api.get('/users');
      return response.data.users || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère un utilisateur par son ID
   * @param {number} userId
   * @returns {Promise<Object>}
   */
  getUserById: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data.user;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  ,
  /**
   * Réactive un utilisateur (admin ou l'utilisateur lui-même)
   * @param {number} userId
   */
  reactivateUser: async (userId) => {
    try {
      const response = await api.post(`/users/${userId}/reactivate`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default userService;
