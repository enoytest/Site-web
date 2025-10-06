import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const PrivacyPolicyPage: React.FC = () => {
  const { siteConfig } = useAppContext();

  return (
    <div className="bg-brand-dark">
      {/* Sticky Breadcrumb */}
      <div className="sticky top-20 bg-brand-dark/80 backdrop-blur-md z-30 shadow-sm border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="py-3">
            <ol className="flex items-center space-x-2 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-brand-secondary transition-colors">Accueil</Link>
              </li>
              <li>
                <svg className="h-5 w-5 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
                </svg>
              </li>
              <li>
                <span className="font-medium text-gray-200">Politique de Confidentialité</span>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold text-white font-display mb-8 text-center">Politique de Confidentialité</h1>
          <div className="prose prose-lg max-w-none text-gray-300 bg-brand-surface p-8 rounded-lg shadow prose-strong:text-white">
             <p style={{ whiteSpace: 'pre-wrap' }}>{siteConfig.privacyPolicyContent}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;