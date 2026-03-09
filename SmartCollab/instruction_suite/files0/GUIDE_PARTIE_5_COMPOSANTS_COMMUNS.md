# GUIDE IMPLEMENTATION - PARTIE 5 COMPLÈTE
## Prompts ULTRA-DÉTAILLÉS pour les fichiers 76-121

**⚠️ CE DOCUMENT CONTIENT LE CODE COMPLET DE TOUS LES COMPOSANTS REACT**

---

# PHASE 16: COMPOSANTS COMMUNS (8 fichiers)

## Fichier 76/121: frontend/src/components/common/Navbar.jsx

**Chemin:** `frontend/src/components/common/Navbar.jsx`

**Prompt pour IA:**
```
Créer un fichier Navbar.jsx dans le dossier frontend/src/components/common.
Ce composant est la barre de navigation principale de l'application.

Contenu exact à écrire:

/**
 * Composant Navbar - Barre de navigation principale
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  
  const { user, isAuthenticated } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const toggleUserMenu = () => {
    setUserMenuOpen(!userMenuOpen);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/dashboard" className="navbar-logo">
          <span className="logo-icon">📊</span>
          <span className="logo-text">SmartCollab</span>
        </Link>

        {/* Hamburger menu (mobile) */}
        <button className="navbar-hamburger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation links */}
        <div className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          <Link to="/dashboard" className="navbar-link">
            <span className="link-icon">🏠</span>
            Dashboard
          </Link>
          <Link to="/projects" className="navbar-link">
            <span className="link-icon">📁</span>
            Projets
          </Link>
          <Link to="/tasks" className="navbar-link">
            <span className="link-icon">✓</span>
            Tâches
          </Link>
          <Link to="/sprints" className="navbar-link">
            <span className="link-icon">⚡</span>
            Sprints
          </Link>
          <Link to="/team" className="navbar-link">
            <span className="link-icon">👥</span>
            Équipe
          </Link>
        </div>

        {/* User menu */}
        <div className="navbar-user">
          <button className="user-button" onClick={toggleUserMenu}>
            <div className="user-avatar">
              {user?.full_name?.charAt(0).toUpperCase()}
            </div>
            <span className="user-name">{user?.full_name}</span>
            <span className="dropdown-arrow">▼</span>
          </button>

          {userMenuOpen && (
            <div className="user-dropdown">
              <Link to="/profile" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>
                <span className="dropdown-icon">👤</span>
                Mon profil
              </Link>
              <button className="dropdown-item" onClick={handleLogout}>
                <span className="dropdown-icon">🚪</span>
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

Explications:
- useState pour gérer l'ouverture des menus
- useSelector pour récupérer l'utilisateur depuis Redux
- useNavigate pour rediriger après logout
- className avec condition: ${menuOpen ? 'active' : ''}
- Optional chaining: user?.full_name
- charAt(0): récupère la première lettre pour l'avatar
```

**Créer aussi le fichier CSS: Navbar.css**
```css
.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.navbar-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.navbar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: white;
  font-weight: bold;
  font-size: 1.5rem;
}

.logo-icon {
  font-size: 2rem;
}

.navbar-hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
}

.navbar-hamburger span {
  width: 25px;
  height: 3px;
  background: white;
  border-radius: 2px;
}

.navbar-menu {
  display: flex;
  gap: 5px;
}

.navbar-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: background 0.3s;
}

.navbar-link:hover {
  background: rgba(255, 255, 255, 0.1);
}

.navbar-user {
  position: relative;
}

.user-button {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 25px;
  color: white;
  cursor: pointer;
  transition: background 0.3s;
}

.user-button:hover {
  background: rgba(255, 255, 255, 0.2);
}

.user-avatar {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: white;
  color: #667eea;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.user-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 10px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  min-width: 200px;
  overflow: hidden;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  width: 100%;
  background: none;
  border: none;
  text-align: left;
  color: #333;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s;
}

.dropdown-item:hover {
  background: #f5f5f5;
}

/* Responsive */
@media (max-width: 768px) {
  .navbar-hamburger {
    display: flex;
  }

  .navbar-menu {
    position: absolute;
    top: 70px;
    left: 0;
    right: 0;
    background: #667eea;
    flex-direction: column;
    padding: 20px;
    display: none;
  }

  .navbar-menu.active {
    display: flex;
  }

  .user-name {
    display: none;
  }
}
```

---

## Fichier 77/121: frontend/src/components/common/Sidebar.jsx

**Chemin:** `frontend/src/components/common/Sidebar.jsx`

**Prompt pour IA:**
```
Créer un fichier Sidebar.jsx dans le dossier frontend/src/components/common.
Ce composant affiche une barre latérale avec les projets récents.

Contenu exact à écrire:

/**
 * Composant Sidebar - Barre latérale
 */

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProjects } from '../../store/projectSlice';
import { calculateProgress } from '../../utils/helpers';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { projects, loading } = useSelector(state => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  // Prendre les 5 derniers projets
  const recentProjects = projects.slice(0, 5);

  return (
    <>
      {/* Overlay pour mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Projets récents</h2>
          <button className="sidebar-close" onClick={onClose}>×</button>
        </div>

        <Link to="/projects/new" className="sidebar-create-btn">
          <span>+</span> Nouveau projet
        </Link>

        <div className="sidebar-projects">
          {loading && <p className="sidebar-loading">Chargement...</p>}
          
          {!loading && recentProjects.length === 0 && (
            <p className="sidebar-empty">Aucun projet</p>
          )}

          {!loading && recentProjects.map(project => (
            <Link
              key={project.project_id}
              to={`/projects/${project.project_id}`}
              className="sidebar-project"
              onClick={onClose}
            >
              <div className="project-info">
                <h3>{project.project_name}</h3>
                <span className="project-deadline">
                  Deadline: {new Date(project.client_deadline).toLocaleDateString('fr-FR')}
                </span>
              </div>
              <div className="project-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${calculateProgress(5, 10)}%` }}
                  ></div>
                </div>
                <span className="progress-text">50%</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="sidebar-footer">
          <Link to="/projects" onClick={onClose}>
            Voir tous les projets →
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

Explications:
- isOpen et onClose: props pour contrôler l'ouverture
- useEffect pour charger les projets au montage
- slice(0, 5): prend les 5 premiers éléments
- Overlay pour fermer sur mobile
- Style inline pour la barre de progression
```

**Créer aussi Sidebar.css**
```css
.sidebar {
  position: fixed;
  left: 0;
  top: 70px;
  bottom: 0;
  width: 300px;
  background: white;
  border-right: 1px solid #e5e7eb;
  padding: 20px;
  overflow-y: auto;
  transition: transform 0.3s;
  z-index: 900;
}

.sidebar-overlay {
  display: none;
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.sidebar-header h2 {
  font-size: 1.2rem;
  color: #333;
}

.sidebar-close {
  display: none;
  background: none;
  border: none;
  font-size: 2rem;
  color: #999;
  cursor: pointer;
  line-height: 1;
}

.sidebar-create-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  margin-bottom: 20px;
  transition: transform 0.2s;
}

.sidebar-create-btn:hover {
  transform: translateY(-2px);
}

.sidebar-projects {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.sidebar-project {
  padding: 15px;
  background: #f9fafb;
  border-radius: 8px;
  text-decoration: none;
  color: #333;
  transition: background 0.2s;
}

.sidebar-project:hover {
  background: #f3f4f6;
}

.project-info h3 {
  font-size: 0.95rem;
  margin: 0 0 5px 0;
  color: #111;
}

.project-deadline {
  font-size: 0.8rem;
  color: #666;
}

.project-progress {
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.progress-bar {
  flex: 1;
  height: 6px;
  background: #e5e7eb;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s;
}

.progress-text {
  font-size: 0.8rem;
  color: #666;
  font-weight: 600;
}

.sidebar-footer {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
  text-align: center;
}

.sidebar-footer a {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
}

/* Mobile */
@media (max-width: 1024px) {
  .sidebar {
    transform: translateX(-100%);
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .sidebar-overlay {
    display: block;
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 899;
  }

  .sidebar-close {
    display: block;
  }
}
```

---

## Fichier 78/121: frontend/src/components/common/Footer.jsx

**Chemin:** `frontend/src/components/common/Footer.jsx`

**Prompt pour IA:**
```
Créer un fichier Footer.jsx dans le dossier frontend/src/components/common.
Ce composant affiche un pied de page simple.

Contenu exact à écrire:

/**
 * Composant Footer - Pied de page
 */

import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>SmartCollab</h3>
          <p>Gestion de projets Agile avec intelligence artificielle</p>
        </div>

        <div className="footer-section">
          <h4>Liens rapides</h4>
          <ul>
            <li><a href="/dashboard">Dashboard</a></li>
            <li><a href="/projects">Projets</a></li>
            <li><a href="/tasks">Tâches</a></li>
            <li><a href="/team">Équipe</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li><a href="/help">Aide</a></li>
            <li><a href="/docs">Documentation</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Suivez-nous</h4>
          <div className="footer-social">
            <a href="#" aria-label="LinkedIn">💼</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="GitHub">💻</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} SmartCollab. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;

Explications:
- new Date().getFullYear(): année actuelle
- aria-label: accessibilité pour les liens sociaux
- Footer simple avec 4 sections
```

**Créer Footer.css**
```css
.footer {
  background: #1f2937;
  color: white;
  margin-top: auto;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
}

.footer-section h3 {
  font-size: 1.3rem;
  margin-bottom: 10px;
}

.footer-section h4 {
  font-size: 1rem;
  margin-bottom: 15px;
  color: #9ca3af;
}

.footer-section p {
  color: #d1d5db;
  line-height: 1.6;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section ul li {
  margin-bottom: 8px;
}

.footer-section ul li a {
  color: #d1d5db;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-section ul li a:hover {
  color: white;
}

.footer-social {
  display: flex;
  gap: 15px;
  font-size: 1.5rem;
}

.footer-social a {
  transition: transform 0.2s;
}

.footer-social a:hover {
  transform: scale(1.2);
}

.footer-bottom {
  border-top: 1px solid #374151;
  padding: 20px;
  text-align: center;
  color: #9ca3af;
}
```

---

## Fichier 79/121: frontend/src/components/common/LoadingSpinner.jsx

**Chemin:** `frontend/src/components/common/LoadingSpinner.jsx`

**Prompt pour IA:**
```
Créer un fichier LoadingSpinner.jsx dans le dossier frontend/src/components/common.
Ce composant affiche un spinner de chargement.

Contenu exact à écrire:

/**
 * Composant LoadingSpinner - Indicateur de chargement
 */

import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ size = 'medium', fullScreen = false }) => {
  const sizeClass = `spinner-${size}`;
  
  if (fullScreen) {
    return (
      <div className="spinner-fullscreen">
        <div className={`spinner ${sizeClass}`}></div>
        <p>Chargement...</p>
      </div>
    );
  }

  return <div className={`spinner ${sizeClass}`}></div>;
};

export default LoadingSpinner;

Explications:
- Props: size ('small', 'medium', 'large') et fullScreen
- Si fullScreen, affiche en plein écran avec texte
- Sinon, juste le spinner
```

**Créer LoadingSpinner.css**
```css
.spinner {
  border: 3px solid #f3f4f6;
  border-top: 3px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.spinner-small {
  width: 20px;
  height: 20px;
  border-width: 2px;
}

.spinner-medium {
  width: 40px;
  height: 40px;
}

.spinner-large {
  width: 60px;
  height: 60px;
  border-width: 4px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.spinner-fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.9);
  z-index: 9999;
}

.spinner-fullscreen p {
  margin-top: 20px;
  color: #667eea;
  font-weight: 600;
}
```

---

## Fichier 80/121: frontend/src/components/common/ErrorMessage.jsx

**Chemin:** `frontend/src/components/common/ErrorMessage.jsx`

**Prompt pour IA:**
```
Créer un fichier ErrorMessage.jsx dans le dossier frontend/src/components/common.
Ce composant affiche un message d'erreur.

Contenu exact à écrire:

/**
 * Composant ErrorMessage - Message d'erreur
 */

import React from 'react';
import './ErrorMessage.css';

const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="error-message">
      <div className="error-icon">❌</div>
      <div className="error-content">
        <p>{message}</p>
      </div>
      {onClose && (
        <button className="error-close" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;

Explications:
- Si pas de message, ne rien afficher
- Icône X, message, et bouton fermer optionnel
- Props: message (string) et onClose (function optionnelle)
```

**Créer ErrorMessage.css**
```css
.error-message {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 20px;
  background: #fee2e2;
  border-left: 4px solid #ef4444;
  border-radius: 8px;
  margin-bottom: 20px;
  animation: slideIn 0.3s ease-out;
}

.error-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.error-content {
  flex: 1;
}

.error-content p {
  margin: 0;
  color: #991b1b;
  font-weight: 500;
}

.error-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #991b1b;
  cursor: pointer;
  line-height: 1;
  padding: 0;
  width: 24px;
  height: 24px;
}

.error-close:hover {
  opacity: 0.7;
}

@keyframes slideIn {
  from {
    transform: translateY(-20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
```

---

## Fichier 81/121: frontend/src/components/common/SuccessMessage.jsx

**Chemin:** `frontend/src/components/common/SuccessMessage.jsx`

**Prompt pour IA:**
```
Créer un fichier SuccessMessage.jsx dans le dossier frontend/src/components/common.
Ce composant affiche un message de succès (identique à ErrorMessage mais en vert).

Contenu exact à écrire:

/**
 * Composant SuccessMessage - Message de succès
 */

import React from 'react';
import './SuccessMessage.css';

const SuccessMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="success-message">
      <div className="success-icon">✓</div>
      <div className="success-content">
        <p>{message}</p>
      </div>
      {onClose && (
        <button className="success-close" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
};

export default SuccessMessage;

Explications:
- Même structure que ErrorMessage mais avec des couleurs vertes
- Icône check (✓)
```

**Créer SuccessMessage.css**
```css
.success-message {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 20px;
  background: #d1fae5;
  border-left: 4px solid #10b981;
  border-radius: 8px;
  margin-bottom: 20px;
  animation: slideIn 0.3s ease-out;
}

.success-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
  color: #059669;
  font-weight: bold;
}

.success-content {
  flex: 1;
}

.success-content p {
  margin: 0;
  color: #065f46;
  font-weight: 500;
}

.success-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #065f46;
  cursor: pointer;
  line-height: 1;
  padding: 0;
  width: 24px;
  height: 24px;
}

.success-close:hover {
  opacity: 0.7;
}

@keyframes slideIn {
  from {
    transform: translateY(-20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
```

---

## Fichier 82/121: frontend/src/components/common/Modal.jsx

**Chemin:** `frontend/src/components/common/Modal.jsx`

**Prompt pour IA:**
```
Créer un fichier Modal.jsx dans le dossier frontend/src/components/common.
Ce composant est un modal générique réutilisable.

Contenu exact à écrire:

/**
 * Composant Modal - Modal générique
 */

import React, { useEffect } from 'react';
import './Modal.css';

const Modal = ({ isOpen, onClose, title, children, size = 'medium' }) => {
  // Empêcher le scroll du body quand le modal est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Fermer au clic sur Échap
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className={`modal-content modal-${size}`}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;

Explications:
- useEffect pour empêcher le scroll du body
- useEffect pour fermer avec Escape
- handleBackdropClick: ferme si clic sur le fond
- e.target === e.currentTarget: vérifie qu'on clique bien sur le backdrop
- Props: isOpen, onClose, title, children, size
```

**Créer Modal.css**
```css
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 20px;
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal-content {
  background: white;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-small {
  width: 100%;
  max-width: 400px;
}

.modal-medium {
  width: 100%;
  max-width: 600px;
}

.modal-large {
  width: 100%;
  max-width: 900px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 30px;
  border-bottom: 1px solid #e5e7eb;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
  color: #111;
}

.modal-close {
  background: none;
  border: none;
  font-size: 2rem;
  color: #999;
  cursor: pointer;
  line-height: 1;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: background 0.2s;
}

.modal-close:hover {
  background: #f3f4f6;
}

.modal-body {
  padding: 30px;
  overflow-y: auto;
}
```

---

## Fichier 83/121: frontend/src/components/common/ConfirmDialog.jsx

**Chemin:** `frontend/src/components/common/ConfirmDialog.jsx`

**Prompt pour IA:**
```
Créer un fichier ConfirmDialog.jsx dans le dossier frontend/src/components/common.
Ce composant est un dialog de confirmation (utilise Modal).

Contenu exact à écrire:

/**
 * Composant ConfirmDialog - Dialog de confirmation
 */

import React from 'react';
import Modal from './Modal';
import './ConfirmDialog.css';

const ConfirmDialog = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = 'Confirmation',
  message = 'Êtes-vous sûr ?',
  confirmText = 'Confirmer',
  cancelText = 'Annuler',
  type = 'danger' // 'danger', 'warning', 'info'
}) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="small">
      <div className="confirm-dialog">
        <div className={`confirm-icon confirm-icon-${type}`}>
          {type === 'danger' && '⚠️'}
          {type === 'warning' && '⚡'}
          {type === 'info' && 'ℹ️'}
        </div>
        
        <p className="confirm-message">{message}</p>

        <div className="confirm-actions">
          <button 
            className="btn btn-secondary" 
            onClick={onClose}
          >
            {cancelText}
          </button>
          <button 
            className={`btn btn-${type}`} 
            onClick={handleConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;

Explications:
- Utilise le composant Modal
- Props avec valeurs par défaut
- type: 'danger' (rouge), 'warning' (orange), 'info' (bleu)
- Icônes selon le type
```

**Créer ConfirmDialog.css**
```css
.confirm-dialog {
  text-align: center;
}

.confirm-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}

.confirm-message {
  font-size: 1.1rem;
  color: #374151;
  margin-bottom: 30px;
  line-height: 1.6;
}

.confirm-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.btn {
  padding: 10px 24px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-secondary {
  background: #e5e7eb;
  color: #374151;
}

.btn-secondary:hover {
  background: #d1d5db;
}

.btn-danger {
  background: #ef4444;
  color: white;
}

.btn-danger:hover {
  background: #dc2626;
}

.btn-warning {
  background: #f59e0b;
  color: white;
}

.btn-warning:hover {
  background: #d97706;
}

.btn-info {
  background: #3b82f6;
  color: white;
}

.btn-info:hover {
  background: #2563eb;
}
```

---

Voulez-vous que je continue avec les composants d'authentification (fichiers 84-86) et ensuite tous les autres composants et pages jusqu'au fichier 121?
