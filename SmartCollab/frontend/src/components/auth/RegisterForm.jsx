/**
 * Composant RegisterForm - Formulaire d'inscription avec Tailwind CSS
 */

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser, clearError } from '../../store/authSlice';
import { isValidEmail, validatePassword } from '../../utils/validators';
import { TECHNICAL_SKILLS } from '../../utils/constants';
import ErrorMessage from '../common/ErrorMessage';
import SuccessMessage from '../common/SuccessMessage';
import LoadingSpinner from '../common/LoadingSpinner';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone_number: '',
    password: '',
    confirmPassword: '',
    primary_skill: 'Python',
    primary_skill_mastery_score: 5,
    primary_skill_experience_months: 12,
    weekly_sprint_available_hours: 30,
    work_commitment_score: 7
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector(state => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.full_name || formData.full_name.length < 3) {
      newErrors.full_name = 'Nom complet requis (min 3 caractères)';
    }

    if (!formData.email) {
      newErrors.email = 'Email requis';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Email invalide';
    }

    if (!formData.password) {
      newErrors.password = 'Mot de passe requis';
    } else {
      const passwordErrors = validatePassword(formData.password);
      if (passwordErrors.length > 0) {
        newErrors.password = passwordErrors[0];
      }
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      // eslint-disable-next-line no-unused-vars
      const { confirmPassword, ...dataToSend } = formData;
      await dispatch(registerUser(dataToSend)).unwrap();
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      // Erreur gérée par Redux, on peut aussi la logguer pour le développement
      console.error('Erreur d\'inscription:', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 
                    px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">Inscription</h1>
            <p className="text-gray-600">Créez votre compte SmartCollab</p>
          </div>

          {/* Messages */}
          {error && <ErrorMessage message={error} onClose={() => dispatch(clearError())} />}
          {success && <SuccessMessage message="Inscription réussie! Redirection..." />}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nom et Email */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Nom complet *
                </label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border-2 
                             focus:outline-none focus:ring-2 focus:ring-purple-500
                             ${errors.full_name ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Jean Dupont"
                />
                {errors.full_name && (
                  <p className="text-red-600 text-sm">{errors.full_name}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border-2 
                             focus:outline-none focus:ring-2 focus:ring-purple-500
                             ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="jean@email.com"
                />
                {errors.email && (
                  <p className="text-red-600 text-sm">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Téléphone */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Téléphone (optionnel)
              </label>
              <input
                type="tel"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300
                           focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="+33 6 12 34 56 78"
              />
            </div>

            {/* Mots de passe */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Mot de passe *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border-2 
                             focus:outline-none focus:ring-2 focus:ring-purple-500
                             ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="••••••••"
                />
                {errors.password && (
                  <p className="text-red-600 text-sm">{errors.password}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Confirmer *
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border-2 
                             focus:outline-none focus:ring-2 focus:ring-purple-500
                             ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="••••••••"
                />
                {errors.confirmPassword && (
                  <p className="text-red-600 text-sm">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            {/* Compétence principale */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Compétence principale *
              </label>
              <select
                name="primary_skill"
                value={formData.primary_skill}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300
                           focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {TECHNICAL_SKILLS.map(skill => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>
            </div>

            {/* Niveaux (3 colonnes) */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Maîtrise (1-10)
                </label>
                <input
                  type="number"
                  name="primary_skill_mastery_score"
                  value={formData.primary_skill_mastery_score}
                  onChange={handleChange}
                  min="1"
                  max="10"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300
                             focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Expérience (mois)
                </label>
                <input
                  type="number"
                  name="primary_skill_experience_months"
                  value={formData.primary_skill_experience_months}
                  onChange={handleChange}
                  min="0"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300
                             focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Heures/sem
                </label>
                <input
                  type="number"
                  name="weekly_sprint_available_hours"
                  value={formData.weekly_sprint_available_hours}
                  onChange={handleChange}
                  min="1"
                  max="168"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300
                             focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Engagement */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Engagement travail (1-10): {formData.work_commitment_score}
              </label>
              <input
                type="range"
                name="work_commitment_score"
                value={formData.work_commitment_score}
                onChange={handleChange}
                min="1"
                max="10"
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer
                           accent-purple-600"
              />
            </div>

            {/* Submit */}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 px-4 
                         bg-gradient-to-r from-purple-600 to-indigo-600 
                         text-white font-semibold rounded-lg
                         hover:from-purple-700 hover:to-indigo-700
                         disabled:opacity-60
                         transition-all transform hover:scale-[1.02]
                         flex items-center justify-center gap-2"
            >
              {loading ? <LoadingSpinner size="small" color="white" /> : "S'inscrire"}
            </button>
          </form>

          {/* Footer */}
          <div className="text-center pt-4 border-t border-gray-200">
            <p className="text-gray-600">
              Déjà inscrit ?{' '}
              <Link to="/login" className="text-purple-600 font-semibold hover:text-purple-700">
                Se connecter
              </Link>
            </p>
          </div>
        </div>
        </div>
    </div>
  );
};

export default RegisterForm;