import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { Product } from '../../types';
import ConfirmationModal from '../../components/admin/ConfirmationModal';

const TrashProductRow: React.FC<{ product: Product, onRestore: (id: string) => void, onDelete: (product: Product) => void }> = ({ product, onRestore, onDelete }) => (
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
      <td className="p-4 whitespace-nowrap text-right text-sm font-medium">
        <button onClick={() => onRestore(product.id)} className="text-indigo-600 hover:text-indigo-900 mr-4">Restaurer</button>
        <button onClick={() => onDelete(product)} className="text-red-600 hover:text-red-900">Supprimer définitivement</button>
      </td>
    </tr>
);

const AdminTrash: React.FC = () => {
    const { products, restoreProduct, permanentlyDeleteProduct } = useAppContext();
    const [productToDelete, setProductToDelete] = useState<Product | null>(null);

    const trashedProducts = products.filter(p => p.status === 'trashed');

    const openDeleteModal = (product: Product) => {
        setProductToDelete(product);
    };

    const closeDeleteModal = () => {
        setProductToDelete(null);
    };

    const confirmDelete = () => {
        if (productToDelete) {
            permanentlyDeleteProduct(productToDelete.id);
            closeDeleteModal();
        }
    };
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Corbeille</h1>
                <Link to="/admin/products" className="text-sm text-indigo-600 hover:underline">
                    &larr; Retour à la liste des produits
                </Link>
            </div>
            
            {trashedProducts.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-lg shadow-md">
                    <ion-icon name="trash-outline" class="text-6xl text-gray-300"></ion-icon>
                    <p className="mt-4 text-lg text-gray-500">La corbeille est vide.</p>
                </div>
            ) : (
                <div>
                    {/* Desktop Table View */}
                    <div className="hidden md:block bg-white shadow-md rounded-lg overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                             <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produit</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Catégorie</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prix</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {trashedProducts.map(product => (
                                    <TrashProductRow 
                                        key={product.id}
                                        product={product} 
                                        onRestore={restoreProduct}
                                        onDelete={openDeleteModal}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                     {/* Mobile Card View */}
                    <div className="md:hidden space-y-4">
                        {trashedProducts.map(product => (
                            <div key={product.id} className="bg-white rounded-lg shadow-md p-4 space-y-3">
                                <div className="flex items-start space-x-4">
                                    <img className="h-16 w-16 rounded-md object-cover flex-shrink-0" src={product.images[0]} alt={product.name} />
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-900 leading-tight">{product.name}</p>
                                        <p className="text-sm text-gray-500">{product.category}</p>
                                        <p className="text-sm font-semibold text-brand-primary mt-1">{product.price.toLocaleString('fr-CM')} XAF</p>
                                    </div>
                                </div>
                                <div className="flex justify-end space-x-4 border-t pt-3 mt-3">
                                    <button onClick={() => restoreProduct(product.id)} className="text-sm font-semibold text-indigo-600 hover:text-indigo-900">Restaurer</button>
                                    <button onClick={() => openDeleteModal(product)} className="text-sm font-semibold text-red-600 hover:text-red-900">Supprimer définitivement</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <ConfirmationModal
                isOpen={!!productToDelete}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
                title="Suppression Définitive"
            >
                <p>Êtes-vous sûr de vouloir supprimer définitivement le produit <strong className="font-semibold text-gray-800">"{productToDelete?.name}"</strong> ?</p>
                <p className="mt-2 text-red-600 font-semibold">Cette action est irréversible et le produit ne pourra pas être récupéré.</p>
            </ConfirmationModal>
        </div>
    );
};

export default AdminTrash;