import { Product, WhatsAppSettings, Category, SiteConfig, Review } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Pompe à Pénis Électrique Pro',
    price: 35000,
    shortDescription: 'Performance et confort pour des résultats visibles.',
    description: 'Notre pompe à pénis électrique de qualité supérieure est conçue pour un maximum de confort et d\'efficacité. Dotée de plusieurs niveaux de succion, elle aide à améliorer la circulation sanguine et à obtenir des érections plus fortes et durables.',
    highlights: ['Multiples niveaux d\'aspiration', 'Manchon en silicone médical', 'Rechargeable par USB', 'Facile à nettoyer'],
    category: 'Pompes',
    images: ['https://picsum.photos/seed/product1/800/800', 'https://picsum.photos/seed/product1_2/800/800'],
    isAvailable: true,
    stock: 15,
    promotion: {
      isActive: true,
      title: "Offre Spéciale Lancement",
      startDate: new Date().toISOString(),
      endDate: new Date(new Date().getTime() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
      urgencyText: "Stock très limité, profitez-en !",
      badge: "-15%",
    },
    status: 'active',
  },
  {
    id: '2',
    name: 'Vibromasseur Rabbit Intense',
    price: 28000,
    shortDescription: 'Double stimulation pour un plaisir inégalé.',
    description: 'Ce vibromasseur rabbit combine une stimulation vaginale et clitoridienne pour des orgasmes explosifs. Fabriqué en silicone doux pour le corps, il dispose de 10 modes de vibration intenses.',
    highlights: ['Silicone doux et soyeux', '100% étanche', 'Double moteur puissant', 'Design ergonomique'],
    category: 'Sextoys',
    images: ['https://picsum.photos/seed/product2/800/800'],
    isAvailable: true,
    stock: 25,
    promotion: {
      isActive: false,
    },
    status: 'active',
  },
  {
    id: '3',
    name: 'Comprimés Vigueur Naturelle (Boîte de 10)',
    price: 15000,
    shortDescription: 'Un coup de pouce naturel pour votre endurance.',
    description: 'Formulés à base d\'extraits de plantes, nos comprimés sont conçus pour améliorer naturellement votre vigueur et votre endurance sexuelle. À prendre 30 minutes avant l\'activité.',
    highlights: ['Ingrédients naturels', 'Effet rapide', 'Améliore la performance', 'Discret et facile à utiliser'],
    category: 'Comprimés',
    images: ['https://picsum.photos/seed/product3/800/800'],
    isAvailable: true,
    stock: 50,
    promotion: {
      isActive: false,
    },
    status: 'active',
  },
  {
    id: '4',
    name: 'Huile de Massage Sensuelle "Désir"',
    price: 12500,
    shortDescription: 'Éveillez les sens et pimentez vos préliminaires.',
    description: 'Notre huile de massage sensuelle est parfaite pour les préliminaires. Sa texture soyeuse et son parfum enivrant créent une atmosphère de détente et d\'excitation. Comestible et compatible avec les préservatifs.',
    highlights: ['Parfum aphrodisiaque', 'Texture non grasse', 'Nourrit la peau', 'Compatible tous usages'],
    category: 'Huiles',
    images: ['https://picsum.photos/seed/product4/800/800'],
    isAvailable: true,
    stock: 8,
    promotion: {
      isActive: true,
      title: "Promo du Week-end",
      startDate: new Date().toISOString(),
      endDate: new Date(new Date().getTime() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
      urgencyText: "L'offre se termine ce dimanche !",
      badge: "2 pour 20000 XAF",
    },
    status: 'active',
  },
    {
    id: '5',
    name: 'Anneau vibrant télécommandé',
    price: 22000,
    shortDescription: 'Partagez le contrôle pour un plaisir mutuel.',
    description: 'Cet anneau vibrant en silicone extensible prolonge l\'érection tout en stimulant les deux partenaires. La télécommande sans fil permet de varier les plaisirs à distance.',
    highlights: ['Silicone extensible', '12 modes de vibration', 'Télécommande sans fil', 'Rechargeable'],
    category: 'Sextoys',
    images: ['https://picsum.photos/seed/product5/800/800'],
    isAvailable: true,
    stock: 0,
    promotion: {
      isActive: false,
    },
    status: 'active',
  },
   {
    id: '6',
    name: 'Huile Chauffante Effet Intense',
    price: 14000,
    shortDescription: 'Une douce chaleur pour des sensations décuplées.',
    description: 'Appliquez une petite quantité et soufflez doucement pour activer un effet chauffant surprenant. Idéale pour le massage et l\'exploration des zones érogènes.',
    highlights: ['Effet chauffant au souffle', 'Goût fruité et comestible', 'Longue durée', 'Intensifie les sensations'],
    category: 'Huiles',
    images: ['https://picsum.photos/seed/product6/800/800'],
    isAvailable: false,
    stock: 12,
    promotion: {
      isActive: false,
    },
    status: 'active',
  },
];

export const initialWhatsAppSettings: WhatsAppSettings = {
  phoneNumber: '237612345678',
  defaultMessage: 'Bonjour, je suis intéressé(e) par le produit [Nom du produit]. Est-il toujours disponible ?',
};

export const initialCategories: Category[] = [
    { id: '0', name: 'Non classé', isProtected: true },
    { id: '1', name: 'Pompes' },
    { id: '2', name: 'Sextoys' },
    { id: '3', name: 'Comprimés' },
    { id: '4', name: 'Huiles' },
];

export const initialReviews: Review[] = [
    {
        id: '1',
        productId: '1',
        author: 'Client Satisfait',
        rating: 5,
        comment: 'Absolument incroyable ! Les résultats sont bien au-delà de mes attentes. Facile à utiliser et très efficace. Je recommande vivement ce produit.',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'approved',
    },
    {
        id: '2',
        productId: '1',
        author: 'Anonyme',
        rating: 4,
        comment: 'Bon produit, fonctionne comme décrit. Le manchon en silicone est très confortable. Seul petit bémol, l\'autonomie de la batterie pourrait être un peu meilleure.',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'approved',
    },
    {
        id: '3',
        productId: '2',
        author: 'Couple Heureux',
        rating: 5,
        comment: 'Ma partenaire adore ! Les différents modes sont très variés et la double stimulation est un vrai plus. Produit de très haute qualité.',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'approved',
    },
    {
        id: '4',
        productId: '2',
        author: 'Testeur',
        rating: 4,
        comment: 'Ce produit est génial, mais il est un peu bruyant sur les modes les plus élevés. A part ça, rien à redire.',
        createdAt: new Date().toISOString(),
        status: 'pending',
    },
     {
        id: '5',
        productId: '3',
        author: 'Anonyme',
        rating: 3,
        comment: 'Effet correct mais pas miraculeux. C\'est un bon coup de pouce occasionnel.',
        createdAt: new Date().toISOString(),
        status: 'pending',
    },
];


export const initialSiteConfig: SiteConfig = {
  siteName: "Désir Intime",
  heroTitle: "Accessoires Intimes",
  heroSubtitle: "Qualité, confort et performance.",
  heroImageUrl: "https://picsum.photos/seed/banner/1920/1080",
  primaryColor: "#E6007A",
  secondaryColor: "#D4AF37",
  socialLinks: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
  legalNoticeContent: `MENTIONS LÉGALES

1. Éditeur du Site
Nom du site : Désir Intime
Propriétaire : [Votre Nom ou Entreprise]
Adresse : [Votre Adresse, Douala, Cameroun]
Email : contact@desirintime.cm
Téléphone : +237 612 345 678

2. Hébergement
Ce site est hébergé par [Nom de l'Hébergeur, ex: Vercel, Netlify, etc.].

3. Propriété Intellectuelle
L'ensemble de ce site relève de la législation camerounaise et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés.

4. Public Averti
La vente des produits présentés sur ce site est exclusivement réservée aux personnes majeures (18 ans et plus).`,
  privacyPolicyContent: `POLITIQUE DE CONFIDENTIALITÉ

1. Collecte de l'Information
Nous ne collectons aucune information personnelle directement sur ce site web. La commande et la communication s'effectuent exclusivement via WhatsApp.

2. Utilisation des Informations via WhatsApp
Les informations que vous nous communiquez (nom, numéro, adresse, commande) sont utilisées uniquement pour le traitement de votre commande et la livraison.

3. Confidentialité
Nous nous engageons à garantir la confidentialité totale de vos échanges. Vos informations ne sont jamais partagées à des tiers.

4. Vos Droits
Vous pouvez à tout moment nous demander de supprimer votre historique de conversation sur WhatsApp.`,
  aboutPageTitle: "À Propos de Désir Intime",
  aboutPageSubtitle: "Votre partenaire pour une vie intime épanouie au Cameroun.",
  aboutPageContent: `Chez Désir Intime, nous croyons que le plaisir est un élément essentiel du bien-être. Notre mission est de rendre accessibles des accessoires intimes de haute qualité à travers tout le Cameroun, en toute simplicité et discrétion.

Nous proposons une gamme soigneusement sélectionnée d’accessoires pour hommes, femmes et couples. Chaque produit est choisi pour sa qualité, sa sécurité et sa capacité à améliorer l'expérience intime.

Basés au Cameroun, nous comprenons les besoins de nos clients. C'est pourquoi nous avons opté pour un service de commande direct et personnalisé via WhatsApp, garantissant une communication rapide, privée et efficace.`,
  aboutPageImageUrl: "https://picsum.photos/seed/about/600/400",
};