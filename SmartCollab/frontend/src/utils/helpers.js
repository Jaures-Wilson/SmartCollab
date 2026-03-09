/**
 * Fonctions utilitaires
 */

/**
 * Formate une date au format français
 * @param {string|Date} date
 * @returns {string}
 */
export const formatDate = (date) => {
  if (!date) return '-';
  const d = new Date(date);
  return d.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Formate une date au format court
 * @param {string|Date} date
 * @returns {string}
 */
export const formatDateShort = (date) => {
  if (!date) return '-';
  const d = new Date(date);
  return d.toLocaleDateString('fr-FR');
};

/**
 * Calcule le nombre de jours entre deux dates
 * @param {string|Date} start
 * @param {string|Date} end
 * @returns {number}
 */
export const calculateDuration = (start, end) => {
  if (!start || !end) return 0;
  const d1 = new Date(start);
  const d2 = new Date(end);
  const diffTime = Math.abs(d2 - d1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

/**
 * Retourne la couleur selon le niveau de risque
 * @param {number} score
 * @returns {string}
 */
export const getRiskColor = (score) => {
  if (score < 0.3) return '#10b981'; // vert
  if (score < 0.6) return '#f59e0b'; // orange
  return '#ef4444'; // rouge
};

/**
 * Retourne le label selon le niveau de risque
 * @param {number} score
 * @returns {string}
 */
export const getRiskLabel = (score) => {
  if (score < 0.3) return 'Risque faible';
  if (score < 0.6) return 'Risque moyen';
  return 'Risque élevé';
};

/**
 * Tronque un texte et ajoute "..."
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export const truncate = (text, maxLength = 50) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Calcule le pourcentage de progression
 * @param {number} completed
 * @param {number} total
 * @returns {number}
 */
export const calculateProgress = (completed, total) => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};
