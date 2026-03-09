/**
 * Service de gestion des sprints
 */

import api from './api';

const sprintService = {
  /**
   * Récupère tous les sprints d'un projet
   * @param {number} projectId
   * @returns {Promise<Array>}
   */
  getSprintsByProject: async (projectId) => {
    try {
      const response = await api.get(`/sprints/project/${projectId}`);
      return response.data.sprints || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère un sprint par son ID
   * @param {number} sprintId
   * @returns {Promise<Object>}
   */
  getSprintById: async (sprintId) => {
    try {
      const response = await api.get(`/sprints/${sprintId}`);
      return response.data.sprint;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Crée un nouveau sprint
   * @param {Object} sprintData
   * @returns {Promise<Object>}
   */
  createSprint: async (sprintData) => {
    try {
      const response = await api.post('/sprints', sprintData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Met à jour un sprint
   * @param {number} sprintId
   * @param {Object} sprintData
   * @returns {Promise<Object>}
   */
  updateSprint: async (sprintId, sprintData) => {
    try {
      const response = await api.put(`/sprints/${sprintId}`, sprintData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default sprintService;