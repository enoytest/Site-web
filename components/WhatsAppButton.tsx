import React from 'react';
import { useAppContext } from '../context/AppContext';

interface WhatsAppButtonProps {
  productName: string;
  children: React.ReactNode;
  className?: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ productName, children, className }) => {
  const { settings } = useAppContext();

  const generateLink = () => {
    const message = settings.defaultMessage.replace('[Nom du produit]', productName);
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${settings.phoneNumber}?text=${encodedMessage}`;
  };

  return (
    <a
      href={generateLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-brand-primary rounded-lg shadow-lg shadow-brand-primary/50 hover:brightness-110 transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 focus:ring-offset-brand-dark ${className}`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.654 4.505 1.906 6.403l-1.485 5.444 5.562-1.46z" />
      </svg>
      {children}
    </a>
  );
};

export default WhatsAppButton;