import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import ScrollAnimated from '../components/ScrollAnimated';

const HomePage: React.FC = () => {
  const { products, siteConfig } = useAppContext();
  const popularProducts = products.filter(p => p.status === 'active').slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-brand-dark text-white h-[60vh] md:h-[70vh] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={siteConfig.heroImageUrl} alt="Bannière d'accessoires intimes" className="w-full h-full object-cover opacity-20"/>
           <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent bg-[radial-gradient(ellipse_at_center,rgba(147,51,234,0.15)_0,transparent_70%)]"></div>
        </div>
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-6xl font-extrabold font-display leading-tight drop-shadow-lg text-white">
            {siteConfig.heroTitle}
          </h1>
          <p className="text-xl md:text-2xl mt-4 font-light max-w-2xl mx-auto text-gray-300">
            {siteConfig.heroSubtitle}
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block bg-brand-primary hover:brightness-110 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all transform hover:scale-105 active:scale-100 shadow-lg shadow-brand-primary/50"
          >
            Voir la boutique
          </Link>
        </div>
      </section>

      {/* Popular Products Section */}
      <section className="py-16 bg-brand-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimated>
            <h2 className="text-4xl font-bold text-center mb-10 text-white font-display">Nos Produits Populaires</h2>
          </ScrollAnimated>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularProducts.map((product, index) => (
               <ScrollAnimated key={product.id} transitionDelay={`${index * 100}ms`}>
                <ProductCard product={product} />
              </ScrollAnimated>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-brand-surface">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimated>
            <h2 className="text-4xl font-bold text-center mb-12 text-white font-display">Pourquoi Nous Choisir ?</h2>
          </ScrollAnimated>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
             <ScrollAnimated>
                <div className="p-6">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-primary text-white mx-auto mb-4 shadow-lg shadow-brand-primary/30">
                    <ion-icon name="shield-checkmark-outline" style={{fontSize: '32px'}}></ion-icon>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-brand-light-text">Qualité Garantie</h3>
                <p className="text-gray-400">Nous sélectionnons rigoureusement des produits fiables et sûrs, fabriqués avec des matériaux de haute qualité.</p>
                </div>
            </ScrollAnimated>
             <ScrollAnimated transitionDelay='150ms'>
                <div className="p-6">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-primary text-white mx-auto mb-4 shadow-lg shadow-brand-primary/30">
                    <ion-icon name="rocket-outline" style={{fontSize: '32px'}}></ion-icon>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-brand-light-text">Livraison Rapide & Discrète</h3>
                <p className="text-gray-400">Recevez vos commandes rapidement partout au Cameroun, dans un emballage neutre pour une confidentialité totale.</p>
                </div>
            </ScrollAnimated>
             <ScrollAnimated transitionDelay='300ms'>
                <div className="p-6">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-primary text-white mx-auto mb-4 shadow-lg shadow-brand-primary/30">
                    <ion-icon name="headset-outline" style={{fontSize: '32px'}}></ion-icon>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-brand-light-text">Service Client Dédié</h3>
                <p className="text-gray-400">Notre équipe est disponible sur WhatsApp pour vous conseiller et répondre à toutes vos questions en toute discrétion.</p>
                </div>
            </ScrollAnimated>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;