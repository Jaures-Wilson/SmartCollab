/**
 * Composant Navbar - Barre de navigation principale avec Tailwind CSS
 */

import React, { useState } from 'react';
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import Toggle from './Toggle';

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

  useEffect(() => {
    // ensure the document theme matches stored preference
    const theme = localStorage.getItem('theme') || 'dark';
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, []);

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
            <Toggle />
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