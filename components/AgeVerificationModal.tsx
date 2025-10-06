import React from 'react';

interface AgeVerificationModalProps {
  onVerify: () => void;
}

const AgeVerificationModal: React.FC<AgeVerificationModalProps> = ({ onVerify }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 m-4 max-w-md w-full text-center shadow-2xl transform transition-all">
        <h2 className="text-2xl font-bold font-display text-brand-primary mb-4">Vérification de l'âge</h2>
        <p className="text-gray-700 mb-6">Ce site contient des produits destinés aux adultes. Vous devez avoir 18 ans ou plus pour y accéder.</p>
        <p className="font-semibold text-lg mb-6">Avez-vous 18 ans ou plus ?</p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={onVerify}
            className="bg-brand-primary hover:brightness-90 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 active:scale-100"
          >
            Oui, j'ai 18+
          </button>
          <a
            href="https://www.google.com"
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105 active:scale-100"
          >
            Non, sortir
          </a>
        </div>
      </div>
    </div>
  );
};

export default AgeVerificationModal;