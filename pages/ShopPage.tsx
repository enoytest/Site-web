import React, { useState, useMemo, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import StarRatingFilter from '../components/StarRatingFilter';

interface FilterSidebarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  priceFilter: number | null;
  setPriceFilter: (price: number | null) => void;
  maxPrice: number;
  showUnavailable: boolean;
  setShowUnavailable: (show: boolean) => void;
  ratingFilter: number;
  setRatingFilter: (rating: number) => void;
  resetFilters: () => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  searchTerm,
  setSearchTerm,
  categories,
  selectedCategory,
  setSelectedCategory,
  priceFilter,
  setPriceFilter,
  maxPrice,
  showUnavailable,
  setShowUnavailable,
  ratingFilter,
  setRatingFilter,
  resetFilters,
}) => (
  <aside className="space-y-6">
    {/* Search Filter */}
    <div>
      <h3 className="font-semibold mb-2">Rechercher</h3>
      <div className="relative">
        <input
          type="text"
          placeholder="Nom du produit..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-white/20 rounded-md focus:ring-brand-primary focus:border-brand-primary bg-brand-surface text-brand-light-text"
        />
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <ion-icon name="search-outline" class="text-gray-400"></ion-icon>
        </div>
      </div>
    </div>

    {/* Category Filter */}
    <div>
      <h3 className="font-semibold mb-3">Catégorie</h3>
      <div className="space-y-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`w-full text-left px-4 py-2 text-sm rounded-md transition-colors duration-200 ${
              selectedCategory === cat
                ? 'bg-brand-primary text-white font-semibold'
                : 'bg-brand-dark hover:bg-white/10 text-brand-light-text'
            }`}
          >
            {cat === 'all' ? 'Toutes les catégories' : cat}
          </button>
        ))}
      </div>
    </div>

    {/* Price Filter */}
    <div>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold">Prix Maximum</h3>
        <div className="text-sm text-brand-secondary font-bold">
          {priceFilter?.toLocaleString('fr-CM') ?? maxPrice.toLocaleString('fr-CM')} XAF
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={maxPrice}
        step={1000}
        value={priceFilter ?? maxPrice}
        onChange={(e) => setPriceFilter(Number(e.target.value))}
        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-thumb"
      />
    </div>

    {/* Availability Filter */}
    <div>
      <label className="flex items-center space-x-2 cursor-pointer">
        <input
          type="checkbox"
          checked={showUnavailable}
          onChange={(e) => setShowUnavailable(e.target.checked)}
          className="form-checkbox h-5 w-5 rounded bg-brand-surface border-white/20 text-brand-primary focus:ring-brand-primary"
        />
        <span className="text-sm">Inclure les produits épuisés</span>
      </label>
    </div>

    {/* Rating Filter */}
    <div>
      <h3 className="font-semibold mb-2">Note Minimale</h3>
      <StarRatingFilter rating={ratingFilter} setRating={setRatingFilter} />
    </div>

    {/* Reset Button */}
    <div className="pt-4 border-t border-white/10">
      <button
        onClick={resetFilters}
        className="w-full py-2 text-center text-sm font-semibold rounded-md bg-brand-surface hover:bg-white/10 border border-white/20 transition-colors"
      >
        Réinitialiser les filtres
      </button>
    </div>
  </aside>
);

const ShopPage: React.FC = () => {
  const { products, categories: appCategories, reviews } = useAppContext();
  
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<number | null>(null);
  const [showUnavailable, setShowUnavailable] = useState(false);
  const [ratingFilter, setRatingFilter] = useState(0);
  
  // UI States
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 8;
  
  const activeProducts = useMemo(() => products.filter(p => p.status === 'active'), [products]);

  const categories = useMemo(() => ['all', ...appCategories.map(c => c.name)], [appCategories]);
  
  const maxPrice = useMemo(() => {
    if (activeProducts.length === 0) return 100000;
    return Math.max(...activeProducts.map(p => p.price));
  }, [activeProducts]);
  
  useEffect(() => {
    setPriceFilter(maxPrice);
  }, [maxPrice]);
  
  const productRatings = useMemo(() => {
    const ratings: { [productId: string]: { total: number; count: number } } = {};
    reviews.forEach(review => {
      if (review.status === 'approved') {
        if (!ratings[review.productId]) {
          ratings[review.productId] = { total: 0, count: 0 };
        }
        ratings[review.productId].total += review.rating;
        ratings[review.productId].count += 1;
      }
    });

    const averages: { [productId: string]: number } = {};
    for (const productId in ratings) {
      averages[productId] = ratings[productId].total / ratings[productId].count;
    }
    return averages;
  }, [reviews]);


  const filteredProducts = useMemo(() => {
    return activeProducts.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = priceFilter === null || product.price <= priceFilter;
      const matchesAvailability = showUnavailable || product.isAvailable;
      const matchesRating = ratingFilter === 0 || (productRatings[product.id] || 0) >= ratingFilter;
                            
      return matchesCategory && matchesSearch && matchesPrice && matchesAvailability && matchesRating;
    });
  }, [activeProducts, searchTerm, selectedCategory, priceFilter, showUnavailable, ratingFilter, productRatings]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, priceFilter, showUnavailable, ratingFilter]);
  
  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isFilterOpen]);


  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handleNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const handlePrevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));
  
  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setPriceFilter(maxPrice);
    setShowUnavailable(false);
    setRatingFilter(0);
  };

  const filterSidebarProps = {
    searchTerm,
    setSearchTerm,
    categories,
    selectedCategory,
    setSelectedCategory,
    priceFilter,
    setPriceFilter,
    maxPrice,
    showUnavailable,
    setShowUnavailable,
    ratingFilter,
    setRatingFilter,
    resetFilters,
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-white font-display">Notre Boutique</h1>
        <p className="mt-2 text-lg text-gray-400">Découvrez tous nos accessoires de plaisir.</p>
      </div>

      <div className="lg:grid lg:grid-cols-4 lg:gap-8">
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="sticky top-24 p-6 bg-brand-surface rounded-lg shadow-lg border border-white/10">
            <h2 className="text-2xl font-bold font-display mb-6">Filtres</h2>
            <FilterSidebar {...filterSidebarProps} />
          </div>
        </div>

        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-brand-surface border border-white/10 rounded-lg font-semibold"
          >
            <ion-icon name="options-outline"></ion-icon>
            Afficher les filtres
          </button>
        </div>
        
        {/* Mobile Filter Panel */}
         <div className={`lg:hidden fixed inset-0 z-40 transform transition-transform ${isFilterOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="absolute inset-0 bg-black/60" onClick={() => setIsFilterOpen(false)}></div>
            <div className="relative w-4/5 max-w-sm h-full bg-brand-dark shadow-xl p-6 overflow-y-auto">
                 <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
                    <h2 className="text-2xl font-bold font-display">Filtres</h2>
                    <button onClick={() => setIsFilterOpen(false)}><ion-icon name="close-outline" class="text-3xl"></ion-icon></button>
                 </div>
                <FilterSidebar {...filterSidebarProps} />
            </div>
         </div>

        {/* Products Grid & Pagination */}
        <main className="lg:col-span-3">
          <div className="mb-6">
              <p className="text-gray-400">
                <span className="font-bold text-white">{filteredProducts.length}</span> produit{filteredProducts.length !== 1 ? 's' : ''} trouvé{filteredProducts.length !== 1 ? 's' : ''}
              </p>
          </div>
          {paginatedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {paginatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-brand-surface rounded-lg">
              <p className="text-2xl text-gray-400 font-semibold">Aucun produit trouvé</p>
              <p className="mt-2 text-gray-500">Essayez d'ajuster vos filtres.</p>
               <button
                  onClick={resetFilters}
                  className="mt-6 py-2 px-5 text-center text-sm font-semibold rounded-md bg-brand-primary hover:brightness-110 transition-colors"
                >
                  Réinitialiser tous les filtres
                </button>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-12 space-x-2 sm:space-x-4">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-brand-surface border border-white/10 rounded-md text-gray-300 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                aria-label="Page précédente"
              >
                <ion-icon name="arrow-back-outline"></ion-icon>
                <span className="hidden sm:inline">Précédent</span>
              </button>
              <span className="text-gray-300 font-medium px-2" aria-live="polite">
                Page {currentPage} / {totalPages}
              </span>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-brand-surface border border-white/10 rounded-md text-gray-300 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                aria-label="Page suivante"
              >
                <span className="hidden sm:inline">Suivant</span>
                <ion-icon name="arrow-forward-outline"></ion-icon>
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ShopPage;