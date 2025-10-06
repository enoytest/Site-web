import React, { useState } from 'react';
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import AdminProductList from './AdminProductList';
import AdminProductForm from './AdminProductForm';
import AdminSettings from './AdminSettings';
import AdminCategories from './AdminCategories';
import AdminCustomization from './AdminCustomization';
import AdminReviews from './AdminReviews';
import AdminTrash from './AdminTrash';

interface SidebarContentProps {
    onLogout: () => void;
    onNavigate: () => void;
}

const SidebarContent: React.FC<SidebarContentProps> = ({ onLogout, onNavigate }) => {
    const navLinkClass = "flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors";
    const activeLinkClass = "bg-brand-primary text-white hover:bg-brand-primary";
    const { products } = useAppContext();
    const trashedCount = products.filter(p => p.status === 'trashed').length;

    return (
        <>
            <div className="p-4 border-b">
                <h2 className="text-2xl font-bold text-brand-primary font-display">Admin Panel</h2>
            </div>
            <nav className="flex-grow p-4 space-y-2">
                <NavLink to="/admin/products" onClick={onNavigate} className={({isActive}) => `${navLinkClass} ${isActive ? activeLinkClass : ''}`}>
                    <ion-icon name="cube-outline" class="mr-3 text-xl"></ion-icon>
                    Produits
                </NavLink>
                <NavLink to="/admin/categories" onClick={onNavigate} className={({isActive}) => `${navLinkClass} ${isActive ? activeLinkClass : ''}`}>
                    <ion-icon name="pricetags-outline" class="mr-3 text-xl"></ion-icon>
                    Catégories
                </NavLink>
                <NavLink to="/admin/reviews" onClick={onNavigate} className={({isActive}) => `${navLinkClass} ${isActive ? activeLinkClass : ''}`}>
                    <ion-icon name="chatbox-ellipses-outline" class="mr-3 text-xl"></ion-icon>
                    Avis
                </NavLink>
                 <NavLink to="/admin/trash" onClick={onNavigate} className={({isActive}) => `${navLinkClass} ${isActive ? activeLinkClass : ''} relative`}>
                    <ion-icon name="trash-outline" class="mr-3 text-xl"></ion-icon>
                    Corbeille
                    {trashedCount > 0 && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">{trashedCount}</span>
                    )}
                </NavLink>
                <NavLink to="/admin/customization" onClick={onNavigate} className={({isActive}) => `${navLinkClass} ${isActive ? activeLinkClass : ''}`}>
                    <ion-icon name="color-palette-outline" class="mr-3 text-xl"></ion-icon>
                    Personnalisation
                </NavLink>
                <NavLink to="/admin/settings" onClick={onNavigate} className={({isActive}) => `${navLinkClass} ${isActive ? activeLinkClass : ''}`}>
                    <ion-icon name="settings-outline" class="mr-3 text-xl"></ion-icon>
                    Paramètres
                </NavLink>
            </nav>
            <div className="p-4 border-t">
                <button onClick={onLogout} className="w-full flex items-center justify-center px-4 py-2 text-gray-700 rounded-md hover:bg-red-100 hover:text-red-700 transition-colors">
                    <ion-icon name="log-out-outline" class="mr-3 text-xl"></ion-icon>
                    Déconnexion
                </button>
            </div>
        </>
    );
};


const AdminDashboard: React.FC = () => {
    const { logout } = useAppContext();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };
    
    const handleNavigate = () => setIsSidebarOpen(false);

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar for desktop */}
            <aside className="hidden md:flex w-64 bg-white shadow-md flex-col">
                <SidebarContent onLogout={handleLogout} onNavigate={handleNavigate} />
            </aside>

            {/* Mobile menu overlay */}
            <div className={`fixed inset-0 z-30 bg-black bg-opacity-50 transition-opacity md:hidden ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsSidebarOpen(false)}></div>
            
            {/* Sidebar for mobile */}
            <aside className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-40 transform transition-transform md:hidden ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <SidebarContent onLogout={handleLogout} onNavigate={handleNavigate} />
            </aside>

            <div className="flex-1 flex flex-col">
                {/* Top bar for mobile */}
                <header className="md:hidden bg-white shadow-sm flex items-center justify-between p-4">
                    <h1 className="text-xl font-bold text-brand-primary">Admin Panel</h1>
                    <button onClick={() => setIsSidebarOpen(true)} className="text-gray-600">
                        <ion-icon name="menu-outline" class="text-2xl"></ion-icon>
                    </button>
                </header>

                {/* Main Content */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                    <Routes>
                        <Route path="products" element={<AdminProductList />} />
                        <Route path="products/new" element={<AdminProductForm />} />
                        <Route path="products/edit/:id" element={<AdminProductForm />} />
                        <Route path="categories" element={<AdminCategories />} />
                        <Route path="reviews" element={<AdminReviews />} />
                        <Route path="trash" element={<AdminTrash />} />
                        <Route path="customization" element={<AdminCustomization />} />
                        <Route path="settings" element={<AdminSettings />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;