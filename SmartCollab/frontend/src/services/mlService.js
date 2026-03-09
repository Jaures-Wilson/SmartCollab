/**
 * Service Machine Learning
 */

import api from './api';

const mlService = {
  /**
   * Fait une prédiction de risque de retard
   * @param {Object} taskData - Données de la tâche
   * @returns {Promise<Object>}
   */
  predictTaskRisk: async (taskData) => {
    try {
      const response = await api.post('/ml/predict-risk', taskData);
      return response.data.prediction;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Récupère les informations sur le modèle ML
   * @returns {Promise<Object>}
   */
  getModelInfo: async () => {
    try {
      const response = await api.get('/ml/model-info');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  /**
   * Calcule le niveau de risque à partir du score
   * @param {number} confidenceScore
   * @returns {Object} - {level: string, color: string, text: string}
   */
  getRiskLevel: (confidenceScore) => {
    if (confidenceScore < 0.3) {
      return {
        level: 'low',
        color: '#10b981', // vert
        text: 'Risque faible'
      };
    } else if (confidenceScore < 0.6) {
      return {
        level: 'medium',
        color: '#f59e0b', // orange
        text: 'Risque moyen'
      };
    } else {
      return {
        level: 'high',
        color: '#ef4444', // rouge
        text: 'Risque élevé'
      };
    }
  }
};

export default mlService;