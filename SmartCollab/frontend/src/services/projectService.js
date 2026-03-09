/**
 * Service de gestion des projets
 */

import api from './api';

const projectService = {
  /**
   * Récupère tous les projets de l'utilisateur connecté
   * @returns {Promise<Array>}
   */
  getAllProjects: async () => {
    try {
      const response = await api.get('/projects');
      return response.data.projects || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère un projet par son ID
   * @param {number} projectId
   * @returns {Promise<Object>}
   */
  getProjectById: async (projectId) => {
    try {
      const response = await api.get(`/projects/${projectId}`);
      return response.data.project;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Crée un nouveau projet
   * @param {Object} projectData
   * @returns {Promise<Object>}
   */
  createProject: async (projectData) => {
    try {
      const response = await api.post('/projects', projectData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Met à jour un projet
   * @param {number} projectId
   * @param {Object} projectData
   * @returns {Promise<Object>}
   */
  updateProject: async (projectId, projectData) => {
    try {
      const response = await api.put(`/projects/${projectId}`, projectData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Supprime un projet
   * @param {number} projectId
   * @returns {Promise}
   */
  deleteProject: async (projectId) => {
    try {
      const response = await api.delete(`/projects/${projectId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
  ,
  /**
   * Récupère les membres d'un projet
   * @param {number} projectId
   */
  getProjectMembers: async (projectId) => {
    try {
      const response = await api.get(`/projects/${projectId}/members`);
      return response.data.members || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Ajoute un membre au projet
   * @param {number} projectId
   * @param {number} userId
   */
  addMember: async (projectId, userId) => {
    try {
      const response = await api.post(`/projects/${projectId}/members`, { user_id: userId });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Retire un membre du projet
   * @param {number} projectId
   * @param {number} userId
   */
  removeMember: async (projectId, userId) => {
    try {
      const response = await api.delete(`/projects/${projectId}/members/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default projectService;
