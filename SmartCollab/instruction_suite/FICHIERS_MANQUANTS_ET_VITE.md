# 🔧 FICHIERS MANQUANTS ET CONFIGURATION VITE
## Tous les fichiers non fournis + Adaptation pour Vite

---

## ⚠️ IMPORTANT: CONFIGURATION VITE

Vous avez créé l'app avec **Vite** au lieu de **create-react-app**. Voici les modifications nécessaires.

---

# PARTIE 1: CONFIGURATION VITE

## Fichier: vite.config.js (NOUVEAU)

**Chemin:** `frontend/vite.config.js`

**Contenu:**
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})
```

---

## Fichier: package.json (MODIFIÉ pour Vite)

**Chemin:** `frontend/package.json`

**Contenu:**
```json
{
  "name": "smartcollab-frontend",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@reduxjs/toolkit": "^1.9.5",
    "axios": "^1.4.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-redux": "^8.1.1",
    "react-router-dom": "^6.14.0",
    "react-toastify": "^9.1.3",
    "recharts": "^2.7.2"
  },
  "devDependencies": {
    "@types/react": "^18.2.15",
    "@types/react-dom": "^18.2.7",
    "@vitejs/plugin-react": "^4.0.3",
    "vite": "^4.4.5"
  }
}
```

**Après avoir créé ce fichier:**
```bash
cd frontend
npm install
```

---

## Fichier: index.html (MODIFIÉ pour Vite)

**Chemin:** `frontend/index.html` (à la RACINE de frontend, pas dans public/)

**⚠️ IMPORTANT: Avec Vite, index.html est à la racine, PAS dans public/**

**Contenu:**
```html
<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="SmartCollab - Gestion de projets Agile avec Intelligence Artificielle" />
    <meta name="keywords" content="agile, scrum, project management, AI, machine learning" />
    <meta name="author" content="SmartCollab Team" />
    <title>SmartCollab - Agile Project Management with AI</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## Fichier: main.jsx (AU LIEU de index.js)

**Chemin:** `frontend/src/main.jsx`

**⚠️ IMPORTANT: Avec Vite, le point d'entrée s'appelle main.jsx**

**Contenu:**
```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

---

## Fichier: App.jsx (MODIFIÉ pour Vite)

**Chemin:** `frontend/src/App.jsx`

**Contenu:**
```jsx
import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import { router } from './routes'
import store from './store'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'

function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </Provider>
  )
}

export default App
```

**App.css:**
```css
#root {
  width: 100%;
  min-height: 100vh;
}
```

---

# PARTIE 2: FICHIERS PUBLIC/

## Fichier: public/favicon.ico

**Chemin:** `frontend/public/favicon.ico`

**Instructions:**
1. Créer un favicon simple ou télécharger un depuis https://favicon.io
2. Le renommer en `favicon.ico`
3. Le placer dans `frontend/public/`

**OU créer un favicon.svg simple:**

**Fichier:** `frontend/public/favicon.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="20" fill="#667eea"/>
  <text x="50" y="70" font-size="60" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-weight="bold">S</text>
</svg>
```

---

## Fichier: public/manifest.json

**Chemin:** `frontend/public/manifest.json`

**Contenu:**
```json
{
  "short_name": "SmartCollab",
  "name": "SmartCollab - Agile Project Management",
  "description": "Gestion de projets Agile avec Intelligence Artificielle",
  "icons": [
    {
      "src": "favicon.ico",
      "sizes": "64x64 32x32 24x24 16x16",
      "type": "image/x-icon"
    }
  ],
  "start_url": ".",
  "display": "standalone",
  "theme_color": "#667eea",
  "background_color": "#ffffff"
}
```

---

# PARTIE 3: HOOKS PERSONNALISÉS

## Fichier: hooks/useAuth.js

**Chemin:** `frontend/src/hooks/useAuth.js`

**Contenu:**
```js
/**
 * Hook personnalisé pour l'authentification
 */

import { useSelector } from 'react-redux';

const useAuth = () => {
  const { user, isAuthenticated, loading } = useSelector(state => state.auth);

  return {
    user,
    isAuthenticated,
    loading,
    isAdmin: user?.role === 'admin'
  };
};

export default useAuth;
```

---

## Fichier: hooks/useApi.js

**Chemin:** `frontend/src/hooks/useApi.js`

**Contenu:**
```js
/**
 * Hook personnalisé pour les appels API
 */

import { useState, useCallback } from 'react';

const useApi = (apiFunc) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (...args) => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiFunc(...args);
      setData(result);
      return result;
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunc]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    reset
  };
};

export default useApi;
```

---

## Fichier: hooks/useDebounce.js

**Chemin:** `frontend/src/hooks/useDebounce.js`

**Contenu:**
```js
/**
 * Hook personnalisé pour le debouncing
 * Utile pour les champs de recherche
 */

import { useState, useEffect } from 'react';

const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
```

**Exemple d'utilisation:**
```jsx
const [searchTerm, setSearchTerm] = useState('');
const debouncedSearchTerm = useDebounce(searchTerm, 500);

useEffect(() => {
  // Faire la recherche uniquement quand l'utilisateur arrête de taper
  if (debouncedSearchTerm) {
    searchAPI(debouncedSearchTerm);
  }
}, [debouncedSearchTerm]);
```

---

## Fichier: hooks/useLocalStorage.js

**Chemin:** `frontend/src/hooks/useLocalStorage.js`

**Contenu:**
```js
/**
 * Hook personnalisé pour utiliser localStorage
 */

import { useState, useEffect } from 'react';

const useLocalStorage = (key, initialValue) => {
  // État pour stocker la valeur
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Fonction pour mettre à jour la valeur
  const setValue = (value) => {
    try {
      // Permet à value d'être une fonction comme avec useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  // Supprimer la valeur
  const removeValue = () => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue, removeValue];
};

export default useLocalStorage;
```

**Exemple d'utilisation:**
```jsx
const [theme, setTheme, removeTheme] = useLocalStorage('theme', 'light');

// Changer le thème
setTheme('dark');

// Supprimer le thème
removeTheme();
```

---

# PARTIE 4: STYLES MANQUANTS

## Fichier: styles/variables.css

**Chemin:** `frontend/src/styles/variables.css`

**Contenu:**
```css
/**
 * Variables CSS globales
 */

:root {
  /* Couleurs principales */
  --primary-color: #667eea;
  --primary-dark: #5568d3;
  --primary-light: #9f7aea;
  --secondary-color: #764ba2;
  
  /* Couleurs de statut */
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --error-color: #ef4444;
  --info-color: #3b82f6;
  
  /* Couleurs de fond */
  --bg-primary: #ffffff;
  --bg-secondary: #f9fafb;
  --bg-tertiary: #f3f4f6;
  
  /* Couleurs de texte */
  --text-primary: #111827;
  --text-secondary: #6b7280;
  --text-tertiary: #9ca3af;
  --text-white: #ffffff;
  
  /* Bordures */
  --border-color: #e5e7eb;
  --border-radius: 8px;
  --border-radius-sm: 4px;
  --border-radius-lg: 12px;
  --border-radius-xl: 16px;
  
  /* Ombres */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  
  /* Espacements */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;
  
  /* Typographie */
  --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;
  --font-size-4xl: 2.25rem;
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 200ms ease;
  --transition-slow: 300ms ease;
  
  /* Z-index */
  --z-dropdown: 1000;
  --z-sticky: 1020;
  --z-fixed: 1030;
  --z-modal-backdrop: 1040;
  --z-modal: 1050;
  --z-popover: 1060;
  --z-tooltip: 1070;
}

/* Mode sombre (optionnel) */
[data-theme="dark"] {
  --bg-primary: #1f2937;
  --bg-secondary: #111827;
  --bg-tertiary: #374151;
  --text-primary: #f9fafb;
  --text-secondary: #d1d5db;
  --text-tertiary: #9ca3af;
  --border-color: #374151;
}
```

---

## Fichier: styles/responsive.css

**Chemin:** `frontend/src/styles/responsive.css`

**Contenu:**
```css
/**
 * Styles responsive
 */

/* Breakpoints */
/* xs: 0px */
/* sm: 640px */
/* md: 768px */
/* lg: 1024px */
/* xl: 1280px */
/* 2xl: 1536px */

/* Mobile First - Styles par défaut pour mobile */

/* Small devices (landscape phones, 640px and up) */
@media (min-width: 640px) {
  .container {
    max-width: 640px;
  }
}

/* Medium devices (tablets, 768px and up) */
@media (min-width: 768px) {
  .container {
    max-width: 768px;
  }
  
  /* Navbar devient horizontal */
  .navbar-menu {
    flex-direction: row;
  }
  
  /* Grid 2 colonnes sur tablette */
  .grid-responsive {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Large devices (desktops, 1024px and up) */
@media (min-width: 1024px) {
  .container {
    max-width: 1024px;
  }
  
  /* Sidebar visible sur desktop */
  .sidebar {
    transform: translateX(0);
  }
  
  /* Grid 3 colonnes sur desktop */
  .grid-responsive {
    grid-template-columns: repeat(3, 1fr);
  }
  
  /* Contenu avec sidebar */
  .content-with-sidebar {
    margin-left: 300px;
  }
}

/* Extra large devices (large desktops, 1280px and up) */
@media (min-width: 1280px) {
  .container {
    max-width: 1280px;
  }
  
  /* Grid 4 colonnes sur grand écran */
  .grid-responsive {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* 2xl devices (larger desktops, 1536px and up) */
@media (min-width: 1536px) {
  .container {
    max-width: 1536px;
  }
}

/* Utilitaires responsive */
.hide-mobile {
  display: none;
}

@media (min-width: 768px) {
  .hide-mobile {
    display: block;
  }
  
  .hide-desktop {
    display: none;
  }
}

/* Texte responsive */
.text-responsive {
  font-size: 1rem;
}

@media (min-width: 768px) {
  .text-responsive {
    font-size: 1.125rem;
  }
}

@media (min-width: 1024px) {
  .text-responsive {
    font-size: 1.25rem;
  }
}

/* Padding responsive */
.padding-responsive {
  padding: 1rem;
}

@media (min-width: 768px) {
  .padding-responsive {
    padding: 1.5rem;
  }
}

@media (min-width: 1024px) {
  .padding-responsive {
    padding: 2rem;
  }
}
```

---

# PARTIE 5: IMPORTER LES STYLES DANS index.css

## Fichier: index.css (COMPLÉTÉ)

**Chemin:** `frontend/src/index.css`

**Contenu COMPLET:**
```css
/* Importer les variables */
@import './styles/variables.css';
@import './styles/responsive.css';

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-family);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: var(--bg-secondary);
  color: var(--text-primary);
  line-height: 1.5;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  font-family: inherit;
}

/* Styles globaux pour les boutons */
.btn {
  padding: 10px 20px;
  border: none;
  border-radius: var(--border-radius);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-base);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  color: var(--text-white);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-secondary {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--border-color);
}

/* Container */
.container {
  width: 100%;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

/* Grid utilitaire */
.grid {
  display: grid;
  gap: var(--spacing-md);
}

.grid-responsive {
  display: grid;
  gap: var(--spacing-md);
  grid-template-columns: 1fr;
}

/* Flex utilitaire */
.flex {
  display: flex;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Scroll personnalisé */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg-tertiary);
}

::-webkit-scrollbar-thumb {
  background: var(--border-color);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--text-tertiary);
}

/* Animation de chargement */
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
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

/* Classes utilitaires */
.text-center {
  text-align: center;
}

.text-right {
  text-align: right;
}

.mt-1 { margin-top: var(--spacing-sm); }
.mt-2 { margin-top: var(--spacing-md); }
.mt-3 { margin-top: var(--spacing-lg); }

.mb-1 { margin-bottom: var(--spacing-sm); }
.mb-2 { margin-bottom: var(--spacing-md); }
.mb-3 { margin-bottom: var(--spacing-lg); }

.p-1 { padding: var(--spacing-sm); }
.p-2 { padding: var(--spacing-md); }
.p-3 { padding: var(--spacing-lg); }
```

---

# RÉCAPITULATIF DES FICHIERS MANQUANTS

## ✅ Maintenant fournis:

1. **Configuration Vite:**
   - ✅ vite.config.js
   - ✅ package.json (modifié)
   - ✅ index.html (à la racine)
   - ✅ main.jsx (au lieu de index.js)
   - ✅ App.jsx (modifié)

2. **Public/**
   - ✅ favicon.svg (ou .ico)
   - ✅ manifest.json

3. **Hooks/**
   - ✅ useAuth.js
   - ✅ useApi.js
   - ✅ useDebounce.js
   - ✅ useLocalStorage.js

4. **Styles/**
   - ✅ variables.css
   - ✅ responsive.css
   - ✅ index.css (complété)

---

# COMMANDES POUR DÉMARRER

```bash
# 1. Installer les dépendances
cd frontend
npm install

# 2. Démarrer le serveur de développement
npm run dev

# L'application démarrera sur http://localhost:3000
```

---

# DIFFÉRENCES VITE vs CREATE-REACT-APP

| Aspect | Create React App | Vite |
|--------|------------------|------|
| Point d'entrée | src/index.js | src/main.jsx |
| HTML | public/index.html | index.html (racine) |
| Imports | import React from 'react' | import React from 'react' (optionnel) |
| Scripts | npm start | npm run dev |
| Build | npm run build | npm run build |
| Vitesse | Plus lent | Beaucoup plus rapide |

---

# ✅ CHECKLIST FINALE

Fichiers à créer/modifier pour Vite:
- [ ] vite.config.js (nouveau)
- [ ] package.json (modifier)
- [ ] index.html (déplacer à la racine)
- [ ] src/main.jsx (renommer depuis index.js)
- [ ] src/App.jsx (vérifier les imports)
- [ ] public/favicon.svg
- [ ] public/manifest.json
- [ ] src/hooks/ (4 fichiers)
- [ ] src/styles/ (2 fichiers + index.css complété)

**Maintenant vous avez VRAIMENT tous les fichiers! 🎉**
