import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { SiteConfig } from '../../types';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-700 mb-4 pb-3 border-b">{title}</h2>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );

const Input: React.FC<{ name: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }> = ({ name, label, value, onChange, placeholder }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type="text"
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
      />
    </div>
  );
  
const ColorInput: React.FC<{ name: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }> = ({ name, label, value, onChange }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="flex items-center gap-3">
         <input
          type="color"
          id={`${name}-picker`}
          name={name}
          value={value}
          onChange={onChange}
          className="h-10 w-10 p-1 border border-gray-300 rounded-md cursor-pointer"
        />
        <input
          type="text"
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
        />
      </div>
    </div>
  );

const TextArea: React.FC<{ name: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; rows?: number }> = ({ name, label, value, onChange, rows = 10 }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
      />
    </div>
  );

const AdminCustomization: React.FC = () => {
  const { siteConfig, updateSiteConfig } = useAppContext();
  const [config, setConfig] = useState<SiteConfig>(siteConfig);
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({ ...prev, [name]: value }));
    setIsSaved(false);
  };

  const handleTextAreaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({ ...prev, [name]: value }));
    setIsSaved(false);
  };

  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value,
      },
    }));
    setIsSaved(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteConfig(config);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Personnalisation du Site</h1>
      <form onSubmit={handleSubmit} className="space-y-8">
        <Section title="Identité du Site">
          <Input name="siteName" label="Nom du Site" value={config.siteName} onChange={handleChange} />
        </Section>

        <Section title="Page d'accueil (Hero)">
          <Input name="heroTitle" label="Titre Principal" value={config.heroTitle} onChange={handleChange} />
          <Input name="heroSubtitle" label="Sous-titre" value={config.heroSubtitle} onChange={handleChange} />
          <Input name="heroImageUrl" label="URL de l'image de fond" value={config.heroImageUrl} onChange={handleChange} placeholder="https://exemple.com/image.jpg" />
        </Section>

        <Section title="Page À Propos">
          <Input name="aboutPageTitle" label="Titre de la page" value={config.aboutPageTitle} onChange={handleChange} />
          <Input name="aboutPageSubtitle" label="Sous-titre de la page" value={config.aboutPageSubtitle} onChange={handleChange} />
          <TextArea name="aboutPageContent" label="Contenu de la page" value={config.aboutPageContent} onChange={handleTextAreaChange} rows={8}/>
          <Input name="aboutPageImageUrl" label="URL de l'image" value={config.aboutPageImageUrl} onChange={handleChange} placeholder="https://exemple.com/image.jpg" />
        </Section>
        
        <Section title="Couleurs de la Marque">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ColorInput name="primaryColor" label="Couleur Primaire" value={config.primaryColor} onChange={handleChange} />
                <ColorInput name="secondaryColor" label="Couleur Secondaire" value={config.secondaryColor} onChange={handleChange} />
            </div>
        </Section>

        <Section title="Réseaux Sociaux">
          <Input name="facebook" label="Lien Facebook" value={config.socialLinks.facebook || ''} onChange={handleSocialChange} placeholder="https://facebook.com/votresociete" />
          <Input name="instagram" label="Lien Instagram" value={config.socialLinks.instagram || ''} onChange={handleSocialChange} placeholder="https://instagram.com/votresociete" />
        </Section>
        
        <Section title="Pages Légales">
          <TextArea name="legalNoticeContent" label="Contenu Mentions Légales" value={config.legalNoticeContent || ''} onChange={handleTextAreaChange} />
          <TextArea name="privacyPolicyContent" label="Contenu Politique de Confidentialité" value={config.privacyPolicyContent || ''} onChange={handleTextAreaChange} />
        </Section>

        <div className="flex items-center justify-end sticky bottom-6">
          <div className="bg-white p-2 rounded-full shadow-lg flex items-center gap-4">
            {isSaved && <span className="text-green-600 px-4 transition-opacity">Enregistré avec succès !</span>}
            <button
              type="submit"
              className="px-6 py-3 font-semibold text-white bg-brand-primary rounded-full hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary shadow-md transition-transform transform hover:scale-105"
            >
              Enregistrer les Modifications
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AdminCustomization;