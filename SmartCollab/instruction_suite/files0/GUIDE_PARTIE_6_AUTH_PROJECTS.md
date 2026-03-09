# GUIDE IMPLEMENTATION - PARTIE 6
## Composants Auth et Projects (fichiers 84-91)

---

# PHASE 17: COMPOSANTS D'AUTHENTIFICATION (3 fichiers)

## Fichier 84/121: frontend/src/components/auth/LoginForm.jsx

**Chemin:** `frontend/src/components/auth/LoginForm.jsx`

**Prompt pour IA:**
```
Créer un fichier LoginForm.jsx dans le dossier frontend/src/components/auth.
Ce composant est le formulaire de connexion.

Contenu exact à écrire:

/**
 * Composant LoginForm - Formulaire de connexion
 */

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser, clearError } from '../../store/authSlice';
import { isValidEmail } from '../../utils/validators';
import ErrorMessage from '../common/ErrorMessage';
import LoadingSpinner from '../common/LoadingSpinner';
import './AuthForm.css';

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
    // Effacer l'erreur du champ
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
      // La redirection se fera via useEffect
    } catch (err) {
      // L'erreur est gérée par Redux
    }
  };

  return (
    <div className="auth-form-container">
      <div className="auth-form-card">
        <div className="auth-form-header">
          <h1>Connexion</h1>
          <p>Bienvenue sur SmartCollab</p>
        </div>

        {error && <ErrorMessage message={error} onClose={() => dispatch(clearError())} />}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="exemple@email.com"
              autoComplete="email"
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
              placeholder="••••••••"
              autoComplete="current-password"
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-block"
            disabled={loading}
          >
            {loading ? <LoadingSpinner size="small" /> : 'Se connecter'}
          </button>
        </form>

        <div className="auth-form-footer">
          <p>
            Pas encore de compte ?{' '}
            <Link to="/register" className="auth-link">S'inscrire</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;

Explications:
- useState pour gérer le formulaire et les erreurs
- useEffect pour rediriger si déjà connecté
- validate(): vérifie les champs
- handleSubmit(): dispatch loginUser
- .unwrap(): permet de catcher les erreurs avec try/catch
- disabled={loading}: désactive le bouton pendant le chargement
```

**Créer AuthForm.css (partagé par Login et Register)**
```css
.auth-form-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.auth-form-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  padding: 40px;
  width: 100%;
  max-width: 450px;
}

.auth-form-header {
  text-align: center;
  margin-bottom: 30px;
}

.auth-form-header h1 {
  font-size: 2rem;
  color: #111;
  margin-bottom: 10px;
}

.auth-form-header p {
  color: #666;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 600;
  color: #374151;
}

.form-group input,
.form-group select {
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #667eea;
}

.form-group input.error,
.form-group select.error {
  border-color: #ef4444;
}

.error-text {
  color: #ef4444;
  font-size: 0.875rem;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-block {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.auth-form-footer {
  text-align: center;
  margin-top: 20px;
  color: #666;
}

.auth-link {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
}

.auth-link:hover {
  text-decoration: underline;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .auth-form-card {
    padding: 30px 20px;
  }
}
```

---

## Fichier 85/121: frontend/src/components/auth/RegisterForm.jsx

**Chemin:** `frontend/src/components/auth/RegisterForm.jsx`

**Prompt pour IA:**
```
Créer un fichier RegisterForm.jsx dans le dossier frontend/src/components/auth.
Ce composant est le formulaire d'inscription (plus complexe que login).

Contenu exact à écrire:

/**
 * Composant RegisterForm - Formulaire d'inscription
 */

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser, clearError } from '../../store/authSlice';
import { isValidEmail, validatePassword } from '../../utils/validators';
import { TECHNICAL_SKILLS } from '../../utils/constants';
import ErrorMessage from '../common/ErrorMessage';
import SuccessMessage from '../common/SuccessMessage';
import LoadingSpinner from '../common/LoadingSpinner';
import './AuthForm.css';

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
  const { loading, error } = useSelector(state => state.auth);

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

    if (!formData.phone_number) {
      newErrors.phone_number = 'Numéro de téléphone requis';
    }

    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.valid) {
      newErrors.password = passwordValidation.errors.join(', ');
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
      const { confirmPassword, ...dataToSend } = formData;
      await dispatch(registerUser(dataToSend)).unwrap();
      setSuccess(true);
      
      // Rediriger vers login après 2 secondes
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      // L'erreur est gérée par Redux
    }
  };

  return (
    <div className="auth-form-container">
      <div className="auth-form-card" style={{ maxWidth: '600px' }}>
        <div className="auth-form-header">
          <h1>Inscription</h1>
          <p>Créez votre compte SmartCollab</p>
        </div>

        {success && (
          <SuccessMessage message="Inscription réussie ! Redirection vers la connexion..." />
        )}

        {error && <ErrorMessage message={error} onClose={() => dispatch(clearError())} />}

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Informations personnelles */}
          <div className="form-group">
            <label htmlFor="full_name">Nom complet *</label>
            <input
              type="text"
              id="full_name"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              className={errors.full_name ? 'error' : ''}
              placeholder="John Doe"
            />
            {errors.full_name && <span className="error-text">{errors.full_name}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
                placeholder="john@example.com"
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone_number">Téléphone *</label>
              <input
                type="tel"
                id="phone_number"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                className={errors.phone_number ? 'error' : ''}
                placeholder="+237690000000"
              />
              {errors.phone_number && <span className="error-text">{errors.phone_number}</span>}
            </div>
          </div>

          {/* Mots de passe */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">Mot de passe *</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? 'error' : ''}
                placeholder="••••••••"
              />
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirmer *</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={errors.confirmPassword ? 'error' : ''}
                placeholder="••••••••"
              />
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
            </div>
          </div>

          {/* Compétences */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="primary_skill">Compétence principale</label>
              <select
                id="primary_skill"
                name="primary_skill"
                value={formData.primary_skill}
                onChange={handleChange}
              >
                {TECHNICAL_SKILLS.map(skill => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="primary_skill_mastery_score">
                Niveau (1-10)
              </label>
              <input
                type="number"
                id="primary_skill_mastery_score"
                name="primary_skill_mastery_score"
                value={formData.primary_skill_mastery_score}
                onChange={handleChange}
                min="1"
                max="10"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="primary_skill_experience_months">
                Expérience (mois)
              </label>
              <input
                type="number"
                id="primary_skill_experience_months"
                name="primary_skill_experience_months"
                value={formData.primary_skill_experience_months}
                onChange={handleChange}
                min="0"
              />
            </div>

            <div className="form-group">
              <label htmlFor="weekly_sprint_available_hours">
                Heures/semaine
              </label>
              <input
                type="number"
                id="weekly_sprint_available_hours"
                name="weekly_sprint_available_hours"
                value={formData.weekly_sprint_available_hours}
                onChange={handleChange}
                min="15"
                max="40"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-block"
            disabled={loading || success}
          >
            {loading ? <LoadingSpinner size="small" /> : 'S\'inscrire'}
          </button>
        </form>

        <div className="auth-form-footer">
          <p>
            Déjà un compte ?{' '}
            <Link to="/login" className="auth-link">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;

Explications:
- Formulaire beaucoup plus complexe avec tous les champs
- form-row: grille 2 colonnes pour les paires de champs
- type="number" pour les champs numériques
- select avec options générées depuis TECHNICAL_SKILLS
- Confirmation de mot de passe
- Message de succès + redirection automatique
```

---

## Fichier 86/121: frontend/src/components/auth/ProtectedRoute.jsx

**Chemin:** `frontend/src/components/auth/ProtectedRoute.jsx`

**Prompt pour IA:**
```
Créer un fichier ProtectedRoute.jsx dans le dossier frontend/src/components/auth.
Ce composant protège les routes qui nécessitent une authentification.

Contenu exact à écrire:

/**
 * Composant ProtectedRoute - Route protégée
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoadingSpinner from '../common/LoadingSpinner';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useSelector(state => state.auth);

  // Si en train de vérifier l'auth, afficher un spinner
  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  // Si pas authentifié, rediriger vers login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Sinon, afficher le contenu
  return children;
};

export default ProtectedRoute;

Explications:
- Wrapper simple pour protéger les routes
- Vérifie isAuthenticated dans Redux
- Si false, <Navigate to="/login" />
- replace: remplace l'historique au lieu d'ajouter
- Usage: <ProtectedRoute><Page /></ProtectedRoute>
```

---

# PHASE 18: COMPOSANTS DE PROJETS (5 fichiers)

## Fichier 87/121: frontend/src/components/projects/ProjectCard.jsx

**Chemin:** `frontend/src/components/projects/ProjectCard.jsx`

**Prompt pour IA:**
```
Créer un fichier ProjectCard.jsx dans le dossier frontend/src/components/projects.
Ce composant affiche une carte pour un projet.

Contenu exact à écrire:

/**
 * Composant ProjectCard - Carte de projet
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDate, calculateProgress } from '../../utils/helpers';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/projects/${project.project_id}`);
  };

  // Calculer la progression (simplifié pour l'exemple)
  const progress = calculateProgress(5, 10); // À remplacer par vraies données

  // Vérifier si proche de la deadline
  const deadline = new Date(project.client_deadline);
  const today = new Date();
  const daysRemaining = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
  const isUrgent = daysRemaining <= 7 && daysRemaining > 0;
  const isOverdue = daysRemaining < 0;

  return (
    <div className="project-card" onClick={handleClick}>
      <div className="project-card-header">
        <h3>{project.project_name}</h3>
        {isOverdue && <span className="badge badge-danger">En retard</span>}
        {isUrgent && !isOverdue && <span className="badge badge-warning">Urgent</span>}
      </div>

      <div className="project-card-body">
        <div className="project-info-item">
          <span className="info-label">📅 Début:</span>
          <span className="info-value">{formatDate(project.project_start_date)}</span>
        </div>

        <div className="project-info-item">
          <span className="info-label">⏰ Deadline:</span>
          <span className={`info-value ${isOverdue ? 'text-danger' : ''}`}>
            {formatDate(project.client_deadline)}
          </span>
        </div>

        <div className="project-info-item">
          <span className="info-label">📊 Progression:</span>
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        </div>
      </div>

      <div className="project-card-footer">
        <button className="btn-link">Voir détails →</button>
      </div>
    </div>
  );
};

export default ProjectCard;

Explications:
- onClick sur toute la carte pour naviguer
- Calcul des jours restants
- Badges selon l'urgence
- Barre de progression avec style inline
- Math.ceil: arrondi au supérieur
```

**Créer ProjectCard.css**
```css
.project-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.project-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 15px;
}

.project-card-header h3 {
  font-size: 1.2rem;
  color: #111;
  margin: 0;
  flex: 1;
}

.badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.badge-danger {
  background: #fee2e2;
  color: #991b1b;
}

.badge-warning {
  background: #fef3c7;
  color: #92400e;
}

.project-card-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 15px;
}

.project-info-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.info-label {
  font-size: 0.9rem;
  color: #666;
  min-width: 100px;
}

.info-value {
  font-size: 0.9rem;
  color: #333;
  font-weight: 500;
}

.text-danger {
  color: #ef4444;
}

.progress-container {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
}

.progress-bar {
  flex: 1;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s;
}

.progress-text {
  font-size: 0.85rem;
  font-weight: 600;
  color: #667eea;
  min-width: 40px;
  text-align: right;
}

.project-card-footer {
  border-top: 1px solid #e5e7eb;
  padding-top: 15px;
}

.btn-link {
  background: none;
  border: none;
  color: #667eea;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
}

.btn-link:hover {
  text-decoration: underline;
}
```

---

## Fichier 88/121: frontend/src/components/projects/ProjectList.jsx

**Chemin:** `frontend/src/components/projects/ProjectList.jsx`

**Prompt pour IA:**
```
Créer un fichier ProjectList.jsx dans le dossier frontend/src/components/projects.
Ce composant affiche une grille de ProjectCard.

Contenu exact à écrire:

/**
 * Composant ProjectList - Liste de projets
 */

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects } from '../../store/projectSlice';
import ProjectCard from './ProjectCard';
import ProjectForm from './ProjectForm';
import LoadingSpinner from '../common/LoadingSpinner';
import './ProjectList.css';

const ProjectList = () => {
  const [showForm, setShowForm] = useState(false);
  const dispatch = useDispatch();
  const { projects, loading } = useSelector(state => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  return (
    <div className="project-list-container">
      <div className="project-list-header">
        <div>
          <h1>Mes Projets</h1>
          <p>{projects.length} projet(s) actif(s)</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          + Nouveau Projet
        </button>
      </div>

      {loading && (
        <div className="loading-container">
          <LoadingSpinner size="large" />
        </div>
      )}

      {!loading && projects.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📁</div>
          <h2>Aucun projet</h2>
          <p>Créez votre premier projet pour commencer</p>
          <button 
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            Créer un projet
          </button>
        </div>
      )}

      {!loading && projects.length > 0 && (
        <div className="project-grid">
          {projects.map(project => (
            <ProjectCard key={project.project_id} project={project} />
          ))}
        </div>
      )}

      {showForm && (
        <ProjectForm 
          isOpen={showForm}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default ProjectList;

Explications:
- useState pour contrôler l'affichage du formulaire
- useEffect pour charger les projets au montage
- Empty state si aucun projet
- Grid responsive pour les cartes
- Modal ProjectForm pour créer un projet
```

**Créer ProjectList.css**
```css
.project-list-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px 20px;
}

.project-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.project-list-header h1 {
  font-size: 2rem;
  color: #111;
  margin: 0 0 5px 0;
}

.project-list-header p {
  color: #666;
  margin: 0;
}

.loading-container {
  display: flex;
  justify-content: center;
  padding: 60px 20px;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
}

.empty-icon {
  font-size: 5rem;
  margin-bottom: 20px;
}

.empty-state h2 {
  font-size: 1.5rem;
  color: #374151;
  margin-bottom: 10px;
}

.empty-state p {
  color: #666;
  margin-bottom: 30px;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
}

@media (max-width: 768px) {
  .project-list-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .project-grid {
    grid-template-columns: 1fr;
  }
}
```

Voulez-vous que je continue avec les 3 autres composants de projets (ProjectForm, ProjectDetails, ProjectMembers) puis tous les composants de tâches, sprints, dashboard et pages?
