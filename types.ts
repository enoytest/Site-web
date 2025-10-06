export interface Promotion {
  isActive: boolean;
  title?: string;
  startDate?: string;
  endDate?: string;
  urgencyText?: string;
  badge?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  shortDescription: string;
  highlights: string[];
  category: string;
  images: string[];
  isAvailable: boolean;
  stock: number; // New field for stock quantity
  promotion: Promotion;
  status: 'active' | 'trashed';
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number; // 1 to 5
  comment: string;
  createdAt: string; // ISO Date string
  status: 'pending' | 'approved';
}

export interface WhatsAppSettings {
  phoneNumber: string;
  defaultMessage: string;
}

export interface Category {
  id: string;
  name: string;
  isProtected?: boolean;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
}

export interface SiteConfig {
  siteName: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
  primaryColor: string;
  secondaryColor: string;
  socialLinks: SocialLinks;
  legalNoticeContent: string;
  privacyPolicyContent: string;
  aboutPageTitle: string;
  aboutPageSubtitle: string;
  aboutPageContent: string;
  aboutPageImageUrl: string;
}