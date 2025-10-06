import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import WhatsAppButton from './WhatsAppButton';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const isPromoActive = product.promotion.isActive && 
    new Date() > new Date(product.promotion.startDate || 0) &&
    new Date() < new Date(product.promotion.endDate || 0);
    
  const isOutOfStock = !product.isAvailable || product.stock <= 0;

  return (
    <div className="bg-brand-surface border border-white/10 rounded-lg shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-brand-primary/40 hover:border-brand-primary/80 hover:-translate-y-2 flex flex-col">
      <Link to={`/product/${product.id}`} className="block overflow-hidden relative">
        <img src={product.images[0]} alt={product.name} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500" />
        
        {isPromoActive && (
          <div className="absolute top-3 right-3 bg-brand-primary text-white text-xs font-bold px-3 py-1 rounded-full z-20 flex items-center gap-1.5 shadow-lg">
            <ion-icon name="flame" class="text-sm"></ion-icon>
            <span>{product.promotion.badge || 'En Promo'}</span>
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center z-10">
            <span className="text-white text-lg font-bold">Épuisé</span>
          </div>
        )}
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-brand-light-text mb-1 truncate">
          <Link to={`/product/${product.id}`} className="hover:text-brand-secondary transition-colors">{product.name}</Link>
        </h3>
        <p className="text-gray-400 text-sm mb-3 h-10">{product.shortDescription}</p>
        <p className="text-2xl font-bold text-brand-secondary mb-4 mt-auto">{product.price.toLocaleString('fr-CM')} XAF</p>
        {!isOutOfStock ? (
          <WhatsAppButton productName={product.name} className="w-full">
            Commander sur WhatsApp
          </WhatsAppButton>
        ) : (
           <button disabled className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-gray-600 rounded-lg cursor-not-allowed">
            Stock Épuisé
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;