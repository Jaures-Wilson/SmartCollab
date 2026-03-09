# 🎨 SMARTCOLLAB - GUIDE COMPLET AVEC TAILWIND CSS
## Tous les composants React (fichiers 76-121) convertis en Tailwind CSS

**⚠️ VERSION MODERNE AVEC TAILWIND - 0 FICHIERS CSS À CRÉER!**

---

## 📋 TABLE DES MATIÈRES

- **PHASE 16**: Composants Communs (76-83)
- **PHASE 17**: Composants Auth (84-86)
- **PHASE 18**: Composants Projects (87-91)
- **PHASE 19**: Composants Tasks (92-98)
- **PHASE 20**: Composants Sprints (99-102)
- **PHASE 21**: Composants Dashboard (103-106)
- **PHASE 22**: Pages React (107-117)
- **PHASE 23**: Configuration Finale (118-121)

---

# ⚙️ PRÉREQUIS IMPORTANT

Avant de commencer, installer Tailwind CSS dans le projet frontend:

```bash
cd frontend
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Configurer `tailwind.config.js`:**
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'spin-slow': 'spin 1.5s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
```

**Modifier `src/index.css`:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}
```

---

# PHASE 16: COMPOSANTS COMMUNS (8 fichiers)

## Fichier 76/121: frontend/src/components/common/Navbar.jsx

**Chemin:** `frontend/src/components/common/Navbar.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant Navbar - Barre de navigation principale avec Tailwind CSS
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';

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
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2 text-white font-bold text-xl hover:opacity-90 transition-opacity">
            <span className="text-3xl">📊</span>
            <span className="hidden sm:inline">SmartCollab</span>
          </Link>

          {/* Hamburger menu (mobile) */}
          <button 
            className="md:hidden flex flex-col gap-1 p-2"
            onClick={toggleMenu}
          >
            <span className="w-6 h-0.5 bg-white rounded-full transition-all"></span>
            <span className="w-6 h-0.5 bg-white rounded-full transition-all"></span>
            <span className="w-6 h-0.5 bg-white rounded-full transition-all"></span>
          </button>

          {/* Navigation links - Desktop */}
          <div className="hidden md:flex items-center gap-1">
            <Link 
              to="/dashboard" 
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <span>🏠</span>
              <span>Dashboard</span>
            </Link>
            <Link 
              to="/projects" 
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <span>📁</span>
              <span>Projets</span>
            </Link>
            <Link 
              to="/tasks" 
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <span>✓</span>
              <span>Tâches</span>
            </Link>
            <Link 
              to="/sprints" 
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <span>⚡</span>
              <span>Sprints</span>
            </Link>
            <Link 
              to="/team" 
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <span>👥</span>
              <span>Équipe</span>
            </Link>
          </div>

          {/* User menu */}
          <div className="relative">
            <button 
              className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
              onClick={toggleUserMenu}
            >
              <div className="w-8 h-8 rounded-full bg-white text-purple-600 flex items-center justify-center font-bold text-sm">
                {user?.full_name?.charAt(0).toUpperCase()}
              </div>
              <span className="hidden sm:inline text-white font-medium">{user?.full_name}</span>
              <span className="text-white text-xs">▼</span>
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl overflow-hidden animate-slide-in">
                <Link 
                  to="/profile" 
                  className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <span>👤</span>
                  <span>Mon profil</span>
                </Link>
                <button 
                  className="w-full flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={handleLogout}
                >
                  <span>🚪</span>
                  <span>Déconnexion</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-1 animate-slide-in">
            <Link 
              to="/dashboard" 
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              <span>🏠</span>
              <span>Dashboard</span>
            </Link>
            <Link 
              to="/projects" 
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              <span>📁</span>
              <span>Projets</span>
            </Link>
            <Link 
              to="/tasks" 
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              <span>✓</span>
              <span>Tâches</span>
            </Link>
            <Link 
              to="/sprints" 
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              <span>⚡</span>
              <span>Sprints</span>
            </Link>
            <Link 
              to="/team" 
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              <span>👥</span>
              <span>Équipe</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
```

**Explications:**
- ✅ **Aucun fichier CSS** - Tout est fait avec Tailwind
- `sticky top-0 z-50` - Navbar fixe en haut
- `bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700` - Dégradé violet élégant
- `hover:bg-white/10` - Effet hover avec opacité
- `animate-slide-in` - Animation personnalisée définie dans tailwind.config.js
- `hidden md:flex` - Menu desktop caché sur mobile
- `md:hidden` - Menu hamburger caché sur desktop

---

## Fichier 77/121: frontend/src/components/common/Sidebar.jsx

**Chemin:** `frontend/src/components/common/Sidebar.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant Sidebar - Barre latérale avec Tailwind CSS
 */

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProjects } from '../../store/projectSlice';
import { calculateProgress } from '../../utils/helpers';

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
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-16 left-0 h-[calc(100vh-4rem)] w-80 
        bg-white shadow-xl z-40 overflow-y-auto
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:h-auto
      `}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Projets récents</h2>
            <button 
              className="md:hidden text-gray-500 hover:text-gray-700 text-2xl"
              onClick={onClose}
            >
              ×
            </button>
          </div>

          {/* Bouton nouveau projet */}
          <Link 
            to="/projects/new" 
            className="flex items-center justify-center gap-2 w-full py-3 px-4 
                       bg-gradient-to-r from-purple-600 to-indigo-600 
                       text-white rounded-lg font-semibold
                       hover:from-purple-700 hover:to-indigo-700
                       transition-all transform hover:scale-105 shadow-md"
          >
            <span className="text-xl">+</span>
            <span>Nouveau projet</span>
          </Link>

          {/* Liste des projets */}
          <div className="mt-6 space-y-3">
            {loading && (
              <p className="text-center text-gray-500 py-8">Chargement...</p>
            )}
            
            {!loading && recentProjects.length === 0 && (
              <p className="text-center text-gray-500 py-8">Aucun projet</p>
            )}

            {!loading && recentProjects.map(project => (
              <Link
                key={project.project_id}
                to={`/projects/${project.project_id}`}
                className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 
                           transition-colors border border-gray-200"
                onClick={onClose}
              >
                <div className="mb-3">
                  <h3 className="font-semibold text-gray-800 mb-1">
                    {project.project_name}
                  </h3>
                  <span className="text-sm text-gray-600">
                    📅 Deadline: {new Date(project.client_deadline).toLocaleDateString('fr-FR')}
                  </span>
                </div>
                
                {/* Barre de progression */}
                <div className="space-y-1">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 
                                 transition-all duration-300"
                      style={{ width: `${calculateProgress(5, 10)}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-semibold text-purple-600">
                    50%
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <Link 
              to="/projects" 
              className="text-purple-600 hover:text-purple-700 font-semibold 
                         flex items-center justify-center gap-1"
              onClick={onClose}
            >
              Voir tous les projets
              <span>→</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
```

**Explications:**
- `fixed` vs `md:static` - Fixed sur mobile, static sur desktop
- `transform -translate-x-full` - Animation slide depuis la gauche
- `bg-black/50` - Overlay semi-transparent
- `space-y-3` - Espacement vertical entre les projets
- `hover:scale-105` - Effet zoom au hover
- Pas de fichier CSS nécessaire!

---

## Fichier 78/121: frontend/src/components/common/Footer.jsx

**Chemin:** `frontend/src/components/common/Footer.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant Footer - Pied de page avec Tailwind CSS
 */

import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Colonne 1 - À propos */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              SmartCollab
            </h3>
            <p className="text-sm leading-relaxed">
              Plateforme de gestion de projets intelligente avec prédiction ML des risques.
            </p>
          </div>

          {/* Colonne 2 - Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/dashboard" className="hover:text-purple-400 transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-purple-400 transition-colors">
                  Projets
                </Link>
              </li>
              <li>
                <Link to="/tasks" className="hover:text-purple-400 transition-colors">
                  Tâches
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-purple-400 transition-colors">
                  Équipe
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 - Ressources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  API
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 4 - Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span>📧</span>
                <a href="mailto:contact@smartcollab.com" className="hover:text-purple-400 transition-colors">
                  contact@smartcollab.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>📱</span>
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex gap-3 mt-4">
                <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors">
                  <span className="text-sm">f</span>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors">
                  <span className="text-sm">𝕏</span>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors">
                  <span className="text-sm">in</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-6"></div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>
            © {currentYear} SmartCollab. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-purple-400 transition-colors">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-purple-400 transition-colors">
              Conditions d'utilisation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
```

**Explications:**
- `mt-auto` - Pousse le footer en bas de la page
- `grid grid-cols-1 md:grid-cols-4` - Grille responsive
- `space-y-2` - Espacement vertical entre les liens
- `hover:text-purple-400` - Effet hover sur les liens
- Design moderne et professionnel

---

## Fichier 79/121: frontend/src/components/common/LoadingSpinner.jsx

**Chemin:** `frontend/src/components/common/LoadingSpinner.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant LoadingSpinner - Spinner de chargement avec Tailwind CSS
 */

import React from 'react';

const LoadingSpinner = ({ size = 'medium', color = 'purple' }) => {
  // Tailles
  const sizes = {
    small: 'w-5 h-5',
    medium: 'w-10 h-10',
    large: 'w-16 h-16'
  };

  // Couleurs
  const colors = {
    purple: 'border-purple-600',
    blue: 'border-blue-600',
    green: 'border-green-600',
    white: 'border-white'
  };

  return (
    <div className="flex items-center justify-center">
      <div className={`
        ${sizes[size]}
        border-4 
        ${colors[color]}
        border-t-transparent
        rounded-full 
        animate-spin
      `}></div>
    </div>
  );
};

export default LoadingSpinner;
```

**Explications:**
- Props `size` et `color` pour personnalisation
- `animate-spin` - Animation de rotation intégrée à Tailwind
- `border-t-transparent` - Top transparent pour l'effet spinner
- Très simple et réutilisable

---

## Fichier 80/121: frontend/src/components/common/ErrorMessage.jsx

**Chemin:** `frontend/src/components/common/ErrorMessage.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant ErrorMessage - Message d'erreur avec Tailwind CSS
 */

import React from 'react';

const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4 mb-4 animate-slide-in">
      <div className="flex items-start gap-3">
        <span className="text-red-600 text-xl font-bold flex-shrink-0">⚠️</span>
        <div className="flex-1">
          <p className="text-red-800 font-medium">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-red-600 hover:text-red-800 text-2xl font-bold 
                       flex-shrink-0 w-6 h-6 flex items-center justify-center
                       hover:opacity-70 transition-opacity"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
```

**Explications:**
- `border-l-4` - Bordure gauche épaisse
- `bg-red-50` et `border-red-500` - Couleurs d'erreur
- `animate-slide-in` - Animation d'apparition
- `flex items-start` - Alignement en haut pour le bouton close

---

## Fichier 81/121: frontend/src/components/common/SuccessMessage.jsx

**Chemin:** `frontend/src/components/common/SuccessMessage.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant SuccessMessage - Message de succès avec Tailwind CSS
 */

import React from 'react';

const SuccessMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-4 mb-4 animate-slide-in">
      <div className="flex items-start gap-3">
        <span className="text-green-600 text-xl font-bold flex-shrink-0">✓</span>
        <div className="flex-1">
          <p className="text-green-800 font-medium">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-green-600 hover:text-green-800 text-2xl font-bold 
                       flex-shrink-0 w-6 h-6 flex items-center justify-center
                       hover:opacity-70 transition-opacity"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default SuccessMessage;
```

**Explications:**
- Même structure que ErrorMessage
- Couleurs vertes pour succès
- Checkmark ✓ au lieu de ⚠️

---

## Fichier 82/121: frontend/src/components/common/Modal.jsx

**Chemin:** `frontend/src/components/common/Modal.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant Modal - Modal générique avec Tailwind CSS
 */

import React, { useEffect } from 'react';

const Modal = ({ isOpen, onClose, title, children, size = 'medium' }) => {
  // Tailles de modal
  const sizes = {
    small: 'max-w-md',
    medium: 'max-w-2xl',
    large: 'max-w-4xl'
  };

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
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 
                 bg-black/50 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className={`
        ${sizes[size]}
        w-full
        bg-white 
        rounded-xl 
        shadow-2xl 
        max-h-[90vh] 
        flex 
        flex-col
        animate-slide-up
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-3xl font-bold 
                       w-8 h-8 flex items-center justify-center rounded-lg
                       hover:bg-gray-100 transition-colors"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
```

**Explications:**
- `fixed inset-0 z-50` - Modal en plein écran avec z-index élevé
- `bg-black/50` - Fond semi-transparent
- `animate-fade-in` et `animate-slide-up` - Animations définies dans tailwind.config.js
- `max-h-[90vh]` - Hauteur max pour garder le modal dans viewport
- `overflow-y-auto` - Scroll si contenu trop long

---

## Fichier 83/121: frontend/src/components/common/ConfirmDialog.jsx

**Chemin:** `frontend/src/components/common/ConfirmDialog.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant ConfirmDialog - Dialog de confirmation avec Tailwind CSS
 */

import React from 'react';
import Modal from './Modal';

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

  // Styles selon le type
  const typeStyles = {
    danger: {
      icon: '⚠️',
      buttonClass: 'bg-red-600 hover:bg-red-700'
    },
    warning: {
      icon: '⚡',
      buttonClass: 'bg-orange-500 hover:bg-orange-600'
    },
    info: {
      icon: 'ℹ️',
      buttonClass: 'bg-blue-600 hover:bg-blue-700'
    }
  };

  const currentType = typeStyles[type];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="small">
      <div className="text-center space-y-6">
        {/* Icon */}
        <div className="text-6xl">
          {currentType.icon}
        </div>
        
        {/* Message */}
        <p className="text-lg text-gray-700 leading-relaxed">
          {message}
        </p>

        {/* Actions */}
        <div className="flex gap-3 justify-center pt-2">
          <button 
            className="px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg 
                       font-semibold hover:bg-gray-300 transition-colors"
            onClick={onClose}
          >
            {cancelText}
          </button>
          <button 
            className={`px-6 py-2.5 text-white rounded-lg font-semibold 
                       transition-colors ${currentType.buttonClass}`}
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
```

**Explications:**
- Utilise le composant Modal
- `typeStyles` objet pour gérer différents types (danger/warning/info)
- `space-y-6` - Espacement vertical uniforme
- Boutons colorés selon le type d'action
- Design simple et clair

---

# PHASE 17: COMPOSANTS D'AUTHENTIFICATION (3 fichiers)

## Fichier 84/121: frontend/src/components/auth/LoginForm.jsx

**Chemin:** `frontend/src/components/auth/LoginForm.jsx`

**Code complet avec Tailwind CSS:**

```jsx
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
      // L'erreur est gérée par Redux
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
```

**Explications:**
- `min-h-screen flex items-center justify-center` - Centrage parfait
- `bg-gradient-to-br` - Dégradé de fond magnifique
- `focus:ring-2 focus:ring-purple-500` - Anneau de focus accessible
- `transform hover:scale-[1.02]` - Petit effet zoom au hover
- Validation en temps réel avec bordures rouges
- Aucun fichier CSS séparé!

---

## Fichier 85/121: frontend/src/components/auth/RegisterForm.jsx

**Chemin:** `frontend/src/components/auth/RegisterForm.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant RegisterForm - Formulaire d'inscription avec Tailwind CSS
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
      const { confirmPassword, ...dataToSend } = formData;
      await dispatch(registerUser(dataToSend)).unwrap();
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      // Erreur gérée par Redux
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
```

**Explications:**
- `grid md:grid-cols-2` - Layout responsive en 2 colonnes
- `accent-purple-600` - Couleur du range input
- Formulaire complet avec tous les champs
- Validation en temps réel
- Design cohérent avec LoginForm

---

## Fichier 86/121: frontend/src/components/auth/ProtectedRoute.jsx

**Chemin:** `frontend/src/components/auth/ProtectedRoute.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant ProtectedRoute - Route protégée avec Tailwind CSS
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoadingSpinner from '../common/LoadingSpinner';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useSelector(state => state.auth);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-4">
          <LoadingSpinner size="large" />
          <p className="text-gray-600 font-medium">Vérification...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
```

**Explications:**
- Component simple pour protéger les routes
- Affiche un spinner pendant la vérification
- Redirige vers /login si non authentifié
- Très simple et efficace

---

# PHASE 18: COMPOSANTS PROJECTS (5 fichiers)

## Fichier 87/121: frontend/src/components/projects/ProjectCard.jsx

**Chemin:** `frontend/src/components/projects/ProjectCard.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant ProjectCard - Carte de projet avec Tailwind CSS
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDate, calculateProgress } from '../../utils/helpers';

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/projects/${project.project_id}`);
  };

  // Calculer la progression
  const progress = calculateProgress(5, 10); // À remplacer par vraies données

  // Vérifier si proche de la deadline
  const deadline = new Date(project.client_deadline);
  const today = new Date();
  const daysRemaining = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
  const isUrgent = daysRemaining <= 7 && daysRemaining > 0;
  const isOverdue = daysRemaining < 0;

  return (
    <div 
      onClick={handleClick}
      className="bg-white rounded-xl shadow-md hover:shadow-xl 
                 transition-all duration-300 cursor-pointer
                 border border-gray-100 overflow-hidden
                 hover:-translate-y-1"
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold text-gray-900 flex-1">
            {project.project_name}
          </h3>
          {isOverdue && (
            <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
              En retard
            </span>
          )}
          {isUrgent && !isOverdue && (
            <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full">
              Urgent
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-6 space-y-4">
        {/* Dates */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-500">📅 Début:</span>
            <span className="font-medium text-gray-700">
              {formatDate(project.project_start_date)}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-500">⏰ Deadline:</span>
            <span className={`font-medium ${isOverdue ? 'text-red-600' : 'text-gray-700'}`}>
              {formatDate(project.client_deadline)}
            </span>
          </div>
        </div>

        {/* Progression */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">📊 Progression:</span>
            <span className="font-bold text-purple-600">{progress}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 
                         transition-all duration-500 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
        <button className="text-purple-600 font-semibold hover:text-purple-700 
                           transition-colors text-sm flex items-center gap-1">
          Voir détails
          <span>→</span>
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
```

**Explications:**
- `hover:-translate-y-1` - Effet de soulèvement au survol
- `shadow-md hover:shadow-xl` - Ombre qui s'accentue
- Badges conditionnels pour urgence
- Barre de progression animée
- Design moderne et épuré

---

## Fichier 88/121: frontend/src/components/projects/ProjectList.jsx

**Chemin:** `frontend/src/components/projects/ProjectList.jsx`

**Code complet avec Tailwind CSS:**

```jsx
/**
 * Composant ProjectList - Liste de projets avec Tailwind CSS
 */

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects } from '../../store/projectSlice';
import ProjectCard from './ProjectCard';
import ProjectForm from './ProjectForm';
import LoadingSpinner from '../common/LoadingSpinner';

const ProjectList = () => {
  const [showForm, setShowForm] = useState(false);
  const dispatch = useDispatch();
  const { projects, loading } = useSelector(state => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mes Projets</h1>
          <p className="text-gray-600 mt-1">
            {projects.length} projet{projects.length !== 1 ? 's' : ''} actif{projects.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 
                     text-white font-semibold rounded-lg
                     hover:from-purple-700 hover:to-indigo-700
                     transition-all transform hover:scale-105 shadow-md
                     flex items-center gap-2 justify-center"
        >
          <span className="text-xl">+</span>
          <span>Nouveau Projet</span>
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <LoadingSpinner size="large" />
        </div>
      )}

      {/* Empty state */}
      {!loading && projects.length === 0 && (
        <div className="text-center py-20 space-y-6">
          <div className="text-8xl">📁</div>
          <h2 className="text-2xl font-bold text-gray-800">Aucun projet</h2>
          <p className="text-gray-600 max-w-md mx-auto">
            Créez votre premier projet pour commencer à organiser votre travail
          </p>
          <button 
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 
                       text-white font-semibold rounded-lg
                       hover:from-purple-700 hover:to-indigo-700
                       transition-all transform hover:scale-105 shadow-md
                       inline-flex items-center gap-2"
          >
            <span>Créer un projet</span>
          </button>
        </div>
      )}

      {/* Grid de projets */}
      {!loading && projects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <ProjectCard key={project.project_id} project={project} />
          ))}
        </div>
      )}

      {/* Modal formulaire */}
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
```

**Explications:**
- `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` - Grille responsive
- Empty state avec grande icône
- Header responsive avec flex
- Animation sur le bouton
- Design professionnel

---

Voulez-vous que je continue avec les autres fichiers (ProjectForm, ProjectDetails, ProjectMembers, tous les composants de tâches, sprints, dashboard et pages) pour compléter ce guide Tailwind complet ?

