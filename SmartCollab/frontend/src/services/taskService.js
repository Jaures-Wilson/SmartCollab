/**
 * Service de gestion des tâches
 */

import api from './api';

const taskService = {
  /**
   * Récupère toutes les tâches
   * @returns {Promise<Array>}
   */
  getAllTasks: async () => {
    try {
      const response = await api.get('/tasks');
      return response.data.tasks || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère toutes les tâches d'un projet
   * @param {number} projectId
   * @returns {Promise<Array>}
   */
  getTasksByProject: async (projectId) => {
    try {
      const response = await api.get(`/tasks/project/${projectId}`);
      return response.data.tasks || [];
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère une tâche par son ID
   * @param {number} taskId
   * @returns {Promise<Object>}
   */
  getTaskById: async (taskId) => {
    try {
      const response = await api.get(`/tasks/${taskId}`);
      return response.data.task;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Crée une nouvelle tâche
   * @param {Object} taskData
   * @returns {Promise<Object>}
   */
  createTask: async (taskData) => {
    try {
      const response = await api.post('/tasks', taskData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Met à jour une tâche
   * @param {number} taskId
   * @param {Object} taskData
   * @returns {Promise<Object>}
   */
  updateTask: async (taskId, taskData) => {
    try {
      const response = await api.put(`/tasks/${taskId}`, taskData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Change le statut d'une tâche
   * @param {number} taskId
   * @param {string} newStatus
   * @returns {Promise<Object>}
   */
  updateTaskStatus: async (taskId, newStatus) => {
    try {
      const response = await api.put(`/tasks/${taskId}`, {
        task_status: newStatus
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default taskService;