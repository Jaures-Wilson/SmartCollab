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