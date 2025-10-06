import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { WhatsAppSettings } from '../../types';

const AdminSettings: React.FC = () => {
  const { settings, updateSettings, updateAdminCredentials } = useAppContext();
  
  // State for WhatsApp settings
  const [localSettings, setLocalSettings] = useState<WhatsAppSettings>(settings);
  const [isSaved, setIsSaved] = useState(false);

  // State for credentials form
  const [credentials, setCredentials] = useState({
      currentPassword: '',
      newUsername: '',
      newPassword: '',
      confirmPassword: '',
  });
  const [credentialStatus, setCredentialStatus] = useState<{ type: 'success' | 'error', message: string} | null>(null);

  const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setLocalSettings({
      ...localSettings,
      [e.target.name]: e.target.value,
    });
    setIsSaved(false);
  };

  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(localSettings);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleCredentialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setCredentials({
          ...credentials,
          [e.target.name]: e.target.value,
      });
      setCredentialStatus(null);
  };
  
  const handleCredentialSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setCredentialStatus(null);
      
      if (credentials.newPassword !== credentials.confirmPassword) {
          setCredentialStatus({ type: 'error', message: 'Les nouveaux mots de passe ne correspondent pas.' });
          return;
      }
      
      const result = updateAdminCredentials(credentials.currentPassword, credentials.newUsername, credentials.newPassword);
      
      if (result.success) {
          setCredentialStatus({ type: 'success', message: result.message });
          setCredentials({
              currentPassword: '',
              newUsername: '',
              newPassword: '',
              confirmPassword: '',
          });
      } else {
          setCredentialStatus({ type: 'error', message: result.message });
      }
  };


  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Paramètres</h1>
      
      <form onSubmit={handleSettingsSubmit} className="max-w-2xl bg-white p-8 rounded-lg shadow-md space-y-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4 pb-3 border-b">Paramètres WhatsApp</h2>
        <div>
          <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">
            Numéro WhatsApp
          </label>
          <input
            type="text"
            id="phoneNumber"
            name="phoneNumber"
            value={localSettings.phoneNumber}
            onChange={handleSettingsChange}
            placeholder="Ex: 237612345678"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
          />
           <p className="mt-1 text-xs text-gray-500">Doit inclure l'indicatif du pays sans le `+`.</p>
        </div>
        <div>
          <label htmlFor="defaultMessage" className="block text-sm font-medium text-gray-700">
            Message par défaut
          </label>
          <textarea
            id="defaultMessage"
            name="defaultMessage"
            value={localSettings.defaultMessage}
            onChange={handleSettingsChange}
            rows={4}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
          />
          <p className="mt-1 text-xs text-gray-500">Utilisez <code>[Nom du produit]</code> pour insérer dynamiquement le nom du produit.</p>
        </div>
        <div className="flex items-center justify-end">
            {isSaved && <span className="text-green-600 mr-4">Enregistré !</span>}
            <button
                type="submit"
                className="px-6 py-2 font-semibold text-white bg-brand-primary rounded-md hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary"
            >
                Enregistrer les modifications
            </button>
        </div>
      </form>
      
      <form onSubmit={handleCredentialSubmit} className="max-w-2xl bg-white p-8 rounded-lg shadow-md space-y-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4 pb-3 border-b">Sécurité et Accès</h2>

        <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700">Mot de passe actuel</label>
            <input type="password" id="currentPassword" name="currentPassword" value={credentials.currentPassword} onChange={handleCredentialChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"/>
        </div>
        <div>
            <label htmlFor="newUsername" className="block text-sm font-medium text-gray-700">Nouveau nom d'utilisateur</label>
            <input type="text" id="newUsername" name="newUsername" value={credentials.newUsername} onChange={handleCredentialChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"/>
        </div>
        <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">Nouveau mot de passe</label>
            <input type="password" id="newPassword" name="newPassword" value={credentials.newPassword} onChange={handleCredentialChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"/>
        </div>
        <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirmer le nouveau mot de passe</label>
            <input type="password" id="confirmPassword" name="confirmPassword" value={credentials.confirmPassword} onChange={handleCredentialChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"/>
        </div>

        <div className="flex items-center justify-end">
            {credentialStatus && (
                <span className={`text-sm ${credentialStatus.type === 'success' ? 'text-green-600' : 'text-red-600'} mr-4`}>{credentialStatus.message}</span>
            )}
            <button
                type="submit"
                className="px-6 py-2 font-semibold text-white bg-brand-primary rounded-md hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary"
            >
                Mettre à jour les identifiants
            </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
