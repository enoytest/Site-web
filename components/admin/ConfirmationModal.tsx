import React, { useState, useEffect } from 'react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  children: React.ReactNode;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, children }) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsClosing(false);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 250); // Match animation duration
  };

  const handleConfirm = () => {
    onConfirm();
    handleClose();
  };

  const backdropAnimation = isClosing ? 'animate-fade-out' : 'animate-fade-in';
  const modalAnimation = isClosing ? 'animate-slide-down' : 'animate-slide-up';

  return (
    <div 
        className={`fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 ${backdropAnimation}`} 
        aria-labelledby="modal-title" 
        role="dialog" 
        aria-modal="true"
        onClick={handleClose}
    >
      <div 
        className={`bg-white rounded-lg shadow-xl p-6 m-4 max-w-sm w-full transform ${modalAnimation}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start">
            <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                 <ion-icon name="warning-outline" class="text-red-600 text-2xl"></ion-icon>
            </div>
            <div className="ml-4 text-left">
                <h3 className="text-lg font-bold text-gray-900" id="modal-title">{title}</h3>
                <div className="mt-2 text-sm text-gray-600">
                {children}
                </div>
            </div>
        </div>
        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-3 gap-3">
          <button
            type="button"
            onClick={handleClose}
            className="w-full sm:w-auto px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors font-semibold"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="w-full sm:w-auto px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Confirmer la suppression
          </button>
        </div>
      </div>
    </div>
  );
};

// Add some simple animations to the tailwind config for the modal
const styleId = 'modal-animations';
if (!document.getElementById(styleId)) {
  const style = document.createElement('style');
  style.id = styleId;
  style.innerHTML = `
  @keyframes fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
  }
  @keyframes fade-out {
      from { opacity: 1; }
      to { opacity: 0; }
  }
  @keyframes slide-up {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
  }
   @keyframes slide-down {
      from { transform: translateY(0); opacity: 1; }
      to { transform: translateY(20px); opacity: 0; }
  }
  .animate-fade-in {
      animation: fade-in 0.25s ease-out forwards;
  }
   .animate-fade-out {
      animation: fade-out 0.25s ease-in forwards;
  }
  .animate-slide-up {
      animation: slide-up 0.25s ease-out forwards;
  }
  .animate-slide-down {
      animation: slide-down 0.25s ease-in forwards;
  }
  `;
  document.head.appendChild(style);
}

export default ConfirmationModal;