import React from 'react';
import { useAppContext } from '../context/AppContext';

const ContactPage: React.FC = () => {
    const { settings } = useAppContext();
    const contactMessage = encodeURIComponent("Bonjour, j'ai une question concernant vos produits.");
    const whatsappLink = `https://wa.me/${settings.phoneNumber}?text=${contactMessage}`;

  return (
    <div className="bg-brand-dark py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center bg-brand-surface p-10 rounded-xl shadow-lg border border-white/10">
          <h1 className="text-4xl font-extrabold text-white font-display mb-4">Contactez-nous</h1>
          <p className="text-lg text-gray-400 mb-8">
            Pour toute commande ou question, le moyen le plus simple et rapide est de nous contacter directement sur WhatsApp.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-10 py-4 font-bold text-white bg-brand-primary rounded-lg shadow-lg shadow-brand-primary/50 hover:brightness-110 transition-all duration-300 transform hover:scale-105 active:scale-100 text-xl"
            >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.654 4.505 1.906 6.403l-1.485 5.444 5.562-1.46z" />
            </svg>
            Discuter sur WhatsApp
          </a>
           <div className="mt-10 pt-8 border-t border-white/10">
                <h3 className="text-xl font-semibold text-gray-200">Autres Moyens</h3>
                <p className="text-gray-400 mt-4">
                    Email (réponse sous 24h) : <a href="mailto:contact@desirintime.cm" className="text-brand-secondary hover:underline">contact@desirintime.cm</a>
                </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;