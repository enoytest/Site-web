import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import ConfirmationModal from '../../components/admin/ConfirmationModal';
import { Product } from '../../types';

const ProductRow: React.FC<{ product: Product, onDelete: (product: Product) => void }> = ({ product, onDelete }) => (
    <tr className="bg-white">
      <td className="p-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-12 w-12">
            <img className="h-12 w-12 rounded-md object-cover" src={product.images[0]} alt={product.name} />
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">{product.name}</div>
          </div>
        </div>
      </td>
      <td className="p-4 whitespace-nowrap text-sm text-gray-500">{product.category}</td>
      <td className="p-4 whitespace-nowrap text-sm text-gray-500">{product.price.toLocaleString('fr-CM')} XAF</td>
      <td className="p-4 whitespace-nowrap text-sm font-semibold text-gray-700">{product.stock}</td>
      <td className="p-4 whitespace-nowrap">
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
          product.isAvailable ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
        }`}>
          {product.isAvailable ? 'Visible' : 'Caché'}
        </span>
      </td>
      <td className="p-4 whitespace-nowrap text-right text-sm font-medium">
        <Link to={`/admin/products/edit/${product.id}`} className="text-indigo-600 hover:text-indigo-900 mr-4">Modifier</Link>
        <button onClick={() => onDelete(product)} className="text-red-600 hover:text-red-900">Supprimer</button>
      </td>
    </tr>
  );

const AdminProductList: React.FC = () => {
  const { products, categories, deleteProduct } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const activeProducts = products.filter(p => p.status === 'active');
  const trashedCount = products.filter(p => p.status === 'trashed').length;

  const openDeleteModal = (product: Product) => {
    setProductToDelete(product);
  };

  const closeDeleteModal = () => {
    setProductToDelete(null);
  };

  const confirmDelete = () => {
    if (productToDelete) {
      deleteProduct(productToDelete.id);
      closeDeleteModal();
    }
  };

  const filteredProducts = selectedCategory === 'all'
    ? activeProducts
    : activeProducts.filter(p => p.category === selectedCategory);

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Gestion des Produits</h1>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-md bg-white focus:ring-brand-primary focus:border-brand-primary"
            aria-label="Filtrer par catégorie"
          >
            <option value="all">Toutes les catégories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
          <Link
            to="/admin/trash"
            className="flex-shrink-0 text-center px-4 py-2 font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors relative"
          >
            Corbeille
            {trashedCount > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">{trashedCount}</span>}
          </Link>
          <Link
            to="/admin/products/new"
            className="flex-shrink-0 text-center px-4 py-2 font-semibold text-white bg-brand-primary rounded-md hover:bg-red-800 transition-colors"
          >
            Ajouter un produit
          </Link>
        </div>
      </div>

      {/* For larger screens */}
      <div className="hidden md:block bg-white shadow-md rounded-lg overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produit</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Catégorie</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prix</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredProducts.map(product => <ProductRow key={product.id} product={product} onDelete={openDeleteModal} />)}
          </tbody>
        </table>
      </div>

      {/* For smaller screens */}
      <div className="md:hidden space-y-4">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow-md p-4 space-y-3">
            <div className="flex items-center space-x-4">
              <img className="h-16 w-16 rounded-md object-cover" src={product.images[0]} alt={product.name} />
              <div className="flex-1">
                <p className="font-bold text-gray-900">{product.name}</p>
                <p className="text-sm text-gray-500">{product.category}</p>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="font-semibold text-brand-primary">{product.price.toLocaleString('fr-CM')} XAF</span>
              <span className="font-semibold text-gray-700">Stock: {product.stock}</span>
              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                product.isAvailable ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {product.isAvailable ? 'Visible' : 'Caché'}
              </span>
            </div>
            <div className="flex justify-end space-x-3 border-t pt-3 mt-3">
              <Link to={`/admin/products/edit/${product.id}`} className="text-sm text-indigo-600 hover:text-indigo-900">Modifier</Link>
              <button onClick={() => openDeleteModal(product)} className="text-sm text-red-600 hover:text-red-900">Supprimer</button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmationModal
        isOpen={!!productToDelete}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title="Mettre à la corbeille"
      >
        <p>Êtes-vous sûr de vouloir supprimer le produit <strong className="font-semibold text-gray-800">"{productToDelete?.name}"</strong> ?</p>
        <p className="mt-2">Le produit sera déplacé vers la corbeille, où vous pourrez le restaurer ou le supprimer définitivement.</p>
      </ConfirmationModal>
    </div>
  );
};

export default AdminProductList;