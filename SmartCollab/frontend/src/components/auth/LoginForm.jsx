/**
 * Composant LoginForm - Formulaire de connexion avec Tailwind CSS
 */

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser, clearError } from '../../store/authSlice';
import { isValidEmail } from '../../utils/validators';
import ErrorMessage from '../common/ErrorMessage';
import LoadingSpinner from '../common/LoadingSpinner';

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector(state => state.auth);

  // Rediriger si déjà connecté
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  // Nettoyer l'erreur au démontage
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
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

    if (!formData.email) {
      newErrors.email = 'Email requis';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Email invalide';
    }

    if (!formData.password) {
      newErrors.password = 'Mot de passe requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await dispatch(loginUser({
        email: formData.email,
        password: formData.password
      })).unwrap();
    } catch (err) {
      // L'erreur est gérée par Redux mais on va le rappeler dans la console
        console.error('Erreur de connexion:', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 
                    px-4 py-12">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">Connexion</h1>
            <p className="text-gray-600">Bienvenue sur SmartCollab</p>
          </div>

          {/* Error message */}
          {error && <ErrorMessage message={error} onClose={() => dispatch(clearError())} />}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`
                  w-full px-4 py-3 rounded-lg border-2 
                  focus:outline-none focus:ring-2 focus:ring-purple-500
                  transition-colors
                  ${errors.email ? 'border-red-500' : 'border-gray-300'}
                `}
                placeholder="exemple@email.com"
                autoComplete="email"
              />
              {errors.email && (
                <p className="text-red-600 text-sm font-medium">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                Mot de passe
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`
                  w-full px-4 py-3 rounded-lg border-2 
                  focus:outline-none focus:ring-2 focus:ring-purple-500
                  transition-colors
                  ${errors.password ? 'border-red-500' : 'border-gray-300'}
                `}
                placeholder="••••••••"
                autoComplete="current-password"
              />
              {errors.password && (
                <p className="text-red-600 text-sm font-medium">{errors.password}</p>
              )}
            </div>

            {/* Submit button */}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 px-4 
                         bg-gradient-to-r from-purple-600 to-indigo-600 
                         text-white font-semibold rounded-lg
                         hover:from-purple-700 hover:to-indigo-700
                         focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2
                         disabled:opacity-60 disabled:cursor-not-allowed
                         transition-all transform hover:scale-[1.02]
                         flex items-center justify-center gap-2"
            >
              {loading ? <LoadingSpinner size="small" color="white" /> : 'Se connecter'}
            </button>
          </form>

          {/* Footer */}
          <div className="text-center pt-4 border-t border-gray-200">
            <p className="text-gray-600">
              Pas encore de compte ?{' '}
              <Link to="/register" className="text-purple-600 font-semibold hover:text-purple-700">
                S'inscrire
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;