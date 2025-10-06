import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Category } from '../../types';
import ConfirmationModal from '../../components/admin/ConfirmationModal';

const AdminCategories: React.FC = () => {
  const { categories, addCategory, updateCategory, deleteCategory } = useAppContext();
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);
  const [error, setError] = useState<string | null>(null);

  const clearError = () => {
    if (error) setError(null);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    const result = addCategory(newCategoryName);
    if (result.success) {
      setNewCategoryName('');
    } else {
      setError(result.message || 'Une erreur est survenue.');
    }
  };

  const handleUpdateCategory = () => {
    if (!editingCategory) return;
    clearError();
    const result = updateCategory(editingCategory.id, editingCategory.name);
    if (result.success) {
      setEditingCategory(null);
    } else {
      setError(result.message || 'Une erreur est survenue.');
    }
  };

  const openDeleteModal = (category: Category) => {
    clearError();
    setEditingCategory(null);
    setCategoryToDelete(category);
  };

  const closeDeleteModal = () => {
    setCategoryToDelete(null);
  };
  
  const confirmDelete = () => {
    if (!categoryToDelete) return;
    clearError();
    const result = deleteCategory(categoryToDelete.id);
    if (!result.success) {
      setError(result.message || 'Une erreur est survenue lors de la suppression.');
    }
    closeDeleteModal();
  };


  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleUpdateCategory();
    } else if (e.key === 'Escape') {
      setEditingCategory(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Gestion des Catégories</h1>

      {/* Add Category Form */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Ajouter une catégorie</h2>
        <form onSubmit={handleAddCategory} className="flex flex-col sm:flex-row gap-4 items-start">
          <div className="flex-grow w-full">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => {
                setNewCategoryName(e.target.value);
                clearError();
              }}
              placeholder="Nom de la nouvelle catégorie"
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary transition"
              aria-label="Nom de la nouvelle catégorie"
              required
            />
          </div>
          <button type="submit" className="w-full sm:w-auto px-6 py-2 font-semibold text-white bg-brand-primary rounded-md hover:bg-red-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary">
            Ajouter
          </button>
        </form>
      </div>
      
      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 text-red-700 p-4 mb-6 rounded-md shadow flex justify-between items-center" role="alert">
          <div>
            <p className="font-bold">Erreur</p>
            <p className="text-sm">{error}</p>
          </div>
          <button onClick={clearError} className="p-1" aria-label="Fermer">
            <ion-icon name="close-outline" class="text-2xl"></ion-icon>
          </button>
        </div>
      )}

      {/* Categories List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {categories.length > 0 ? (
            categories.map(category => {
              const isProtected = !!category.isProtected;
              return (
              <li key={category.id} className="p-4 flex flex-col sm:flex-row justify-between sm:items-center hover:bg-gray-50 transition-colors">
                {editingCategory?.id === category.id ? (
                  <input 
                    type="text" 
                    value={editingCategory.name}
                    onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                    onKeyDown={handleEditKeyDown}
                    autoFocus
                    className="w-full sm:w-auto flex-grow px-2 py-1 border border-brand-primary rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
                  />
                ) : (
                  <span className="text-lg font-medium text-gray-800">{category.name}</span>
                )}
                <div className="flex space-x-2 flex-shrink-0 mt-3 sm:mt-0 sm:ml-4 self-end sm:self-center">
                  {editingCategory?.id === category.id ? (
                    <>
                      <button onClick={handleUpdateCategory} className="text-green-600 hover:text-green-800 p-2 rounded-full hover:bg-green-100 transition-colors" aria-label="Enregistrer">
                        <ion-icon name="checkmark-circle-outline" class="text-2xl"></ion-icon>
                      </button>
                      <button onClick={() => setEditingCategory(null)} className="text-gray-500 hover:text-gray-800 p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="Annuler">
                        <ion-icon name="close-circle-outline" class="text-2xl"></ion-icon>
                      </button>
                    </>
                  ) : (
                    <>
                      <button 
                        onClick={() => { setEditingCategory(category); clearError(); }} 
                        disabled={isProtected}
                        className="text-indigo-600 hover:text-indigo-800 p-2 rounded-full hover:bg-indigo-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                        aria-label="Modifier">
                        <ion-icon name="create-outline" class="text-2xl"></ion-icon>
                      </button>
                      <button 
                        onClick={() => openDeleteModal(category)} 
                        disabled={isProtected}
                        className="text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                        aria-label="Supprimer">
                        <ion-icon name="trash-outline" class="text-2xl"></ion-icon>
                      </button>
                    </>
                  )}
                </div>
              </li>
            )})
          ) : (
            <li className="text-center text-gray-500 p-8">
              <p>Aucune catégorie n'a encore été ajoutée.</p>
            </li>
          )}
        </ul>
      </div>

      <ConfirmationModal
        isOpen={!!categoryToDelete}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title="Confirmer la suppression"
      >
        <p>Êtes-vous sûr de vouloir supprimer la catégorie <strong className="font-semibold text-gray-800">"{categoryToDelete?.name}"</strong> ?</p>
        <p className="mt-2">Les produits de cette catégorie seront déplacés dans "Non classé".</p>
        <p className="mt-1">Cette action est irréversible.</p>
      </ConfirmationModal>
    </div>
  );
};

export default AdminCategories;