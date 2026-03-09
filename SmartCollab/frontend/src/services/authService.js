/**
 * Service d'authentification
 */

import api from './api';

const authService = {
  /**
   * Inscrit un nouvel utilisateur
   * @param {Object} userData - Données de l'utilisateur
   * @returns {Promise}
   */
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Connecte un utilisateur
   * @param {string} email
   * @param {string} password
   * @returns {Promise}
   */
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      
      // Sauvegarder le token et les infos utilisateur
      if (response.data.access_token) {
        localStorage.setItem('access_token', response.data.access_token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Déconnecte l'utilisateur
   */
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  /**
   * Récupère l'utilisateur actuellement connecté depuis l'API
   * @returns {Promise<Object>}
   */
  getCurrentUserFromAPI: async () => {
    try {
      const response = await api.get('/auth/me');
      // Mettre à jour localStorage avec les données fraîches
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      return response.data.user;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère l'utilisateur actuellement connecté depuis localStorage
   * @returns {Object|null}
   */
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  /**
   * Vérifie si l'utilisateur est authentifié
   * @returns {boolean}
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
  },

  /**
   * Récupère le token JWT
   * @returns {string|null}
   */
  getToken: () => {
    return localStorage.getItem('access_token');
  }
};

export default authService;