import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const pressTimerRef = useRef<number | null>(null);
  const { siteConfig } = useAppContext();

  // Prevent body scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const navLinkClasses = "text-gray-300 hover:text-brand-primary transition-colors duration-300 py-2 md:py-0";
  const activeLinkClasses = "text-brand-primary font-semibold";
  
  // Classes for mobile links
  const mobileNavLinkClasses = "block w-full text-left py-3 px-4 text-lg rounded-md text-gray-200 hover:bg-brand-surface hover:text-brand-primary transition-colors";
  const mobileActiveLinkClasses = "bg-brand-primary/20 text-brand-primary font-bold";

  const handlePressStart = () => {
    pressTimerRef.current = window.setTimeout(() => {
      navigate('/admin/login');
    }, 10000); // 10 seconds
  };

  const handlePressEnd = () => {
    if (pressTimerRef.current) {
      clearTimeout(pressTimerRef.current);
      pressTimerRef.current = null;
    }
  };

  return (
    <>
      <header className="bg-brand-dark/70 backdrop-blur-md shadow-lg shadow-black/20 sticky top-0 z-40 border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <NavLink 
                to="/" 
                className="text-2xl font-bold font-display text-brand-secondary select-none"
                onMouseDown={handlePressStart}
                onMouseUp={handlePressEnd}
                onMouseLeave={handlePressEnd}
                onTouchStart={handlePressStart}
                onTouchEnd={handlePressEnd}
                onContextMenu={(e) => e.preventDefault()}
              >
                {siteConfig.siteName}
              </NavLink>
            </div>
            <div className="hidden md:block">
              <nav className="flex items-center space-x-8">
                <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Accueil</NavLink>
                <NavLink to="/shop" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Boutique</NavLink>
                <NavLink to="/about" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>À Propos</NavLink>
                <NavLink to="/contact" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>Contact</NavLink>
              </nav>
            </div>
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="text-gray-300 hover:text-brand-primary focus:outline-none"
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                aria-label="Toggle menu"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className="md:hidden">
        {/* Backdrop */}
        <div 
          className={`fixed inset-0 bg-black z-30 transition-opacity duration-300 ease-in-out ${isOpen ? 'bg-opacity-60' : 'bg-opacity-0 pointer-events-none'}`}
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        ></div>
        
        {/* Panel */}
        <div
          id="mobile-menu"
          className={`fixed top-0 right-0 h-full w-4/5 max-w-xs bg-brand-dark z-50 shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between p-4 border-b border-white/10">
              <span className="text-xl font-bold font-display text-brand-secondary">{siteConfig.siteName}</span>
          </div>
          <nav className="p-4 space-y-2">
              <NavLink to="/" className={({ isActive }) => `${mobileNavLinkClasses} ${isActive ? mobileActiveLinkClasses : ''}`} onClick={() => setIsOpen(false)}>Accueil</NavLink>
              <NavLink to="/shop" className={({ isActive }) => `${mobileNavLinkClasses} ${isActive ? mobileActiveLinkClasses : ''}`} onClick={() => setIsOpen(false)}>Boutique</NavLink>
              <NavLink to="/about" className={({ isActive }) => `${mobileNavLinkClasses} ${isActive ? mobileActiveLinkClasses : ''}`} onClick={() => setIsOpen(false)}>À Propos</NavLink>
              <NavLink to="/contact" className={({ isActive }) => `${mobileNavLinkClasses} ${isActive ? mobileActiveLinkClasses : ''}`} onClick={() => setIsOpen(false)}>Contact</NavLink>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;