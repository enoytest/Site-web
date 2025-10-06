import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Footer: React.FC = () => {
  const { siteConfig } = useAppContext();
  const { socialLinks } = siteConfig;

  return (
    <footer className="bg-brand-dark border-t border-white/10">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold font-display text-brand-secondary">{siteConfig.siteName}</h3>
            <p className="mt-2 text-gray-400 text-sm">Qualité, confort et performance pour votre plaisir au Cameroun.</p>
             <div className="flex space-x-4 mt-4">
              {socialLinks.facebook && (
                <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-primary transition-colors" aria-label="Facebook">
                  <ion-icon name="logo-facebook" class="text-2xl"></ion-icon>
                </a>
              )}
              {socialLinks.instagram && (
                <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-primary transition-colors" aria-label="Instagram">
                  <ion-icon name="logo-instagram" class="text-2xl"></ion-icon>
                </a>
              )}
            </div>
          </div>
          <div>
            <h4 className="font-semibold tracking-wider uppercase text-brand-primary">Navigation</h4>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li><Link to="/shop" className="hover:text-brand-primary transition-colors">Boutique</Link></li>
              <li><Link to="/about" className="hover:text-brand-primary transition-colors">À Propos</Link></li>
              <li><Link to="/contact" className="hover:text-brand-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold tracking-wider uppercase text-brand-primary">Légal</h4>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li><Link to="/legal" className="hover:text-brand-primary transition-colors">Mentions Légales</Link></li>
              <li><Link to="/privacy" className="hover:text-brand-primary transition-colors">Politique de Confidentialité</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold tracking-wider uppercase text-brand-primary">Contact</h4>
            <p className="mt-4 text-gray-300">Pour toute commande ou question, contactez-nous directement sur WhatsApp.</p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} {siteConfig.siteName}. Tous droits réservés. Vente réservée aux adultes (18+).</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;