import React from 'react';
import { useAppContext } from '../context/AppContext';

const AboutPage: React.FC = () => {
  const { siteConfig } = useAppContext();

  return (
    <div className="bg-brand-dark py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-white font-display mb-4">
            {siteConfig.aboutPageTitle}
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            {siteConfig.aboutPageSubtitle}
          </p>
        </div>
        <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="prose prose-lg text-gray-300 prose-p:text-gray-300 order-2 md:order-1">
              {siteConfig.aboutPageContent.split('\n').filter(p => p.trim() !== '').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="order-1 md:order-2 flex justify-center">
                <img src={siteConfig.aboutPageImageUrl} alt="Image illustrative de la marque Désir Intime" className="rounded-lg shadow-xl w-full h-auto object-cover max-h-96 border-4 border-white/10"/>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;