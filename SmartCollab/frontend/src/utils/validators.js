/**
 * Fonctions de validation
 */

/**
 * Valide un email
 * @param {string} email
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Valide un mot de passe
 * @param {string} password
 * @returns {object} {valid: boolean, errors: string[]}
 */
export const validatePassword = (password) => {
  const errors = [];
  
  if (password.length < 8) {
    errors.push('Au moins 8 caractères');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Au moins une majuscule');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('Au moins un chiffre');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};

/**
 * Valide qu'une date est au format YYYY-MM-DD
 * @param {string} dateString
 * @returns {boolean}
 */
export const isValidDate = (dateString) => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) return false;
  
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};

/**
 * Valide qu'une date est dans le futur
 * @param {string} dateString
 * @returns {boolean}
 */
export const isFutureDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date > today;
};

/**
 * Valide qu'un nombre est dans une plage
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {boolean}
 */
export const isInRange = (value, min, max) => {
  return value >= min && value <= max;
};