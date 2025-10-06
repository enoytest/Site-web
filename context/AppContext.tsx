import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Product, WhatsAppSettings, Category, SiteConfig, Review } from '../types';
import { mockProducts, initialWhatsAppSettings, initialCategories, initialSiteConfig, initialReviews } from '../data/mockData';

interface AdminCredentials {
  username: string;
  password: string;
}

interface AppContextType {
  products: Product[];
  settings: WhatsAppSettings;
  isAuthenticated: boolean;
  categories: Category[];
  siteConfig: SiteConfig;
  reviews: Review[];
  addProduct: (product: Product) => void;
  updateProduct: (updatedProduct: Product) => void;
  deleteProduct: (productId: string) => void; // Soft delete
  restoreProduct: (productId: string) => void;
  permanentlyDeleteProduct: (productId: string) => void;
  updateSettings: (newSettings: WhatsAppSettings) => void;
  updateSiteConfig: (newConfig: SiteConfig) => void;
  login: (user: string, pass: string) => boolean;
  logout: () => void;
  updateAdminCredentials: (currentPass: string, newUser: string, newPass: string) => { success: boolean, message: string };
  addCategory: (name: string) => { success: boolean; message?: string };
  updateCategory: (id: string, newName: string) => { success: boolean; message?: string };
  deleteCategory: (id: string) => { success: boolean; message?: string };
  addReview: (review: Omit<Review, 'id' | 'createdAt' | 'status'>) => void;
  approveReview: (reviewId: string) => void;
  deleteReview: (reviewId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const getInitialState = <T,>(key: string, defaultValue: T): T => {
    try {
        const storedValue = localStorage.getItem(key);
        if (storedValue) {
            return JSON.parse(storedValue);
        }
    } catch (error) {
        console.error(`Error reading from localStorage key “${key}”:`, error);
    }
    return defaultValue;
};

const defaultAdminCredentials: AdminCredentials = { username: 'admin', password: 'password123' };

const sortCategories = (categories: Category[]) => {
    const protectedCategory = categories.find(c => c.isProtected);
    const otherCategories = categories.filter(c => !c.isProtected).sort((a, b) => a.name.localeCompare(b.name));
    return protectedCategory ? [protectedCategory, ...otherCategories] : otherCategories;
}

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => getInitialState('products', mockProducts));
  const [settings, setSettings] = useState<WhatsAppSettings>(initialWhatsAppSettings);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => sessionStorage.getItem('isAdminAuthenticated') === 'true');
  const [adminCredentials, setAdminCredentials] = useState<AdminCredentials>(() => getInitialState('adminCredentials', defaultAdminCredentials));
  const [categories, setCategories] = useState<Category[]>(() => sortCategories(getInitialState('categories', initialCategories)));
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => getInitialState('siteConfig', initialSiteConfig));
  const [reviews, setReviews] = useState<Review[]>(() => getInitialState('reviews', initialReviews));

  useEffect(() => { localStorage.setItem('products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('categories', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('reviews', JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem('siteConfig', JSON.stringify(siteConfig)); }, [siteConfig]);
  useEffect(() => { localStorage.setItem('adminCredentials', JSON.stringify(adminCredentials)); }, [adminCredentials]);

  useEffect(() => {
    if (isAuthenticated) {
      sessionStorage.setItem('isAdminAuthenticated', 'true');
    } else {
      sessionStorage.removeItem('isAdminAuthenticated');
    }
  }, [isAuthenticated]);

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, { ...product, id: new Date().getTime().toString() }]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, status: 'trashed' } : p));
  };
  
  const restoreProduct = (productId: string) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, status: 'active' } : p));
  };

  const permanentlyDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const updateSettings = (newSettings: WhatsAppSettings) => {
    setSettings(newSettings);
  };
  
  const updateSiteConfig = (newConfig: SiteConfig) => {
    setSiteConfig(newConfig);
  };

  const login = (user: string, pass: string): boolean => {
    if (user === adminCredentials.username && pass === adminCredentials.password) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };
  
  const logout = () => setIsAuthenticated(false);

  const updateAdminCredentials = (currentPass: string, newUser: string, newPass: string): { success: boolean, message: string } => {
    if (currentPass !== adminCredentials.password) {
      return { success: false, message: 'Le mot de passe actuel est incorrect.' };
    }
    if (!newUser.trim() || !newPass.trim()) {
      return { success: false, message: 'Le nom d\'utilisateur et le mot de passe ne peuvent pas être vides.' };
    }
    setAdminCredentials({ username: newUser.trim(), password: newPass.trim() });
    return { success: true, message: 'Identifiants mis à jour avec succès.' };
  };
  
  const addCategory = (name: string): { success: boolean, message?: string } => {
    const trimmedName = name.trim();
    if (trimmedName === '') {
      return { success: false, message: 'Le nom de la catégorie ne peut pas être vide.' };
    }
    if (categories.some(c => c.name.toLowerCase() === trimmedName.toLowerCase())) {
        return { success: false, message: 'Cette catégorie existe déjà.' };
    }
    const newCategory: Category = { id: new Date().getTime().toString(), name: trimmedName };
    setCategories(prev => sortCategories([...prev, newCategory]));
    return { success: true };
  };

  const updateCategory = (id: string, newName: string): { success: boolean, message?: string } => {
    const trimmedName = newName.trim();
    if (trimmedName === '') {
      return { success: false, message: 'Le nom de la catégorie ne peut pas être vide.' };
    }
    const oldCategory = categories.find(c => c.id === id);
    if (!oldCategory) {
       return { success: false, message: 'Catégorie non trouvée.' };
    }
    if (oldCategory.isProtected) {
        return { success: false, message: `La catégorie "${oldCategory.name}" est protégée et ne peut pas être modifiée.` };
    }
     if (categories.some(c => c.name.toLowerCase() === trimmedName.toLowerCase() && c.id !== id)) {
        return { success: false, message: 'Une autre catégorie avec ce nom existe déjà.' };
    }
    
    setCategories(prev => sortCategories(prev.map(c => c.id === id ? { ...c, name: trimmedName } : c)));
    setProducts(prev => prev.map(p => p.category === oldCategory.name ? { ...p, category: trimmedName } : p));
    return { success: true };
  };

  const deleteCategory = (id: string): { success: boolean, message?: string } => {
    const categoryToDelete = categories.find(c => c.id === id);
    if (!categoryToDelete) {
        return { success: false, message: 'Catégorie non trouvée.' };
    }
    if (categoryToDelete.isProtected) {
        return { success: false, message: `La catégorie "${categoryToDelete.name}" est protégée et ne peut pas être supprimée.` };
    }

    const uncategorizedCategory = categories.find(c => c.isProtected);
    if (!uncategorizedCategory) {
        return { success: false, message: 'La catégorie par défaut "Non classé" est introuvable. Suppression annulée.'};
    }

    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.category === categoryToDelete.name
          ? { ...p, category: uncategorizedCategory.name }
          : p
      )
    );

    setCategories(prev => prev.filter(c => c.id !== id));
    return { success: true };
  };

  const addReview = (review: Omit<Review, 'id' | 'createdAt' | 'status'>) => {
    const newReview: Review = {
      ...review,
      id: new Date().getTime().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    setReviews(prev => [newReview, ...prev]);
  };

  const approveReview = (reviewId: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, status: 'approved' } : r));
  };
  
  const deleteReview = (reviewId: string) => {
    setReviews(prev => prev.filter(r => r.id !== reviewId));
  };


  const value = {
    products,
    settings,
    isAuthenticated,
    categories,
    siteConfig,
    reviews,
    addProduct,
    updateProduct,
    deleteProduct,
    restoreProduct,
    permanentlyDeleteProduct,
    updateSettings,
    updateSiteConfig,
    login,
    logout,
    updateAdminCredentials,
    addCategory,
    updateCategory,
    deleteCategory,
    addReview,
    approveReview,
    deleteReview,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
