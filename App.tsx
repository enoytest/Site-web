import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';

import { AppProvider, useAppContext } from './context/AppContext';
import AgeVerificationModal from './components/AgeVerificationModal';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProtectedRoute from './components/admin/ProtectedRoute';
import LegalPage from './pages/LegalPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';

const StyleUpdater: React.FC = () => {
  const { siteConfig } = useAppContext();

  useEffect(() => {
    document.documentElement.style.setProperty('--color-brand-primary', siteConfig.primaryColor);
    document.documentElement.style.setProperty('--color-brand-secondary', siteConfig.secondaryColor);
    document.title = `${siteConfig.siteName} - Accessoires de Plaisir au Cameroun`;
  }, [siteConfig]);

  return null;
};

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if(isAdminRoute) {
    return <>{children}</>
  }

  return (
    <div className="flex flex-col min-h-screen bg-brand-dark text-brand-light-text font-sans">
      <Header />
      <main key={location.pathname} className="flex-grow pt-20 animate-fade-in">{children}</main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  const [isVerified, setIsVerified] = useState<boolean>(() => {
    return localStorage.getItem('isAgeVerified') === 'true';
  });

  const handleVerification = () => {
    localStorage.setItem('isAgeVerified', 'true');
    setIsVerified(true);
  };
  
  if (!isVerified) {
    return <AgeVerificationModal onVerify={handleVerification} />;
  }

  return (
    <AppProvider>
      <HashRouter>
        <StyleUpdater />
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/*" element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </MainLayout>
      </HashRouter>
    </AppProvider>
  );
};

export default App;