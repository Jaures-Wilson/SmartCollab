/**
 * Fonctions de formatage
 */

/**
 * Formate un nombre en pourcentage
 * @param {number} value
 * @param {number} decimals
 * @returns {string}
 */
export const formatPercentage = (value, decimals = 0) => {
  return `${(value * 100).toFixed(decimals)}%`;
};

/**
 * Formate une durée en heures
 * @param {number} hours
 * @returns {string}
 */
export const formatHours = (hours) => {
  if (hours < 1) {
    return `${Math.round(hours * 60)} min`;
  }
  return `${hours.toFixed(1)} h`;
};

/**
 * Formate une date ISO en format relatif (il y a X jours)
 * @param {string|Date} date
 * @returns {string}
 */
export const formatRelativeTime = (date) => {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now - d;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return "Aujourd'hui";
  if (diffDays === 1) return 'Hier';
  if (diffDays < 7) return `Il y a ${diffDays} jours`;
  if (diffDays < 30) return `Il y a ${Math.floor(diffDays / 7)} semaines`;
  if (diffDays < 365) return `Il y a ${Math.floor(diffDays / 30)} mois`;
  return `Il y a ${Math.floor(diffDays / 365)} ans`;
};

/**
 * Formate un nom de fichier
 * @param {string} filename
 * @param {number} maxLength
 * @returns {string}
 */
export const formatFilename = (filename, maxLength = 30) => {
  if (filename.length <= maxLength) return filename;
  
  const extension = filename.split('.').pop();
  const nameWithoutExt = filename.substring(0, filename.lastIndexOf('.'));
  const truncated = nameWithoutExt.substring(0, maxLength - extension.length - 4);
  
  return `${truncated}...${extension}`;
};