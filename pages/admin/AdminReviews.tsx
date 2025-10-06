import React, { useState, useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Review } from '../../types';
import ConfirmationModal from '../../components/admin/ConfirmationModal';

const StarRatingDisplay: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex items-center">
    {[...Array(5)].map((_, index) => (
      <ion-icon
        key={index}
        name={index < rating ? 'star' : 'star-outline'}
        class={`text-yellow-400 ${index < rating ? '' : 'text-gray-300'}`}
      ></ion-icon>
    ))}
  </div>
);

const AdminReviews: React.FC = () => {
  const { reviews, approveReview, deleteReview, products } = useAppContext();
  const [filter, setFilter] = useState<'pending' | 'approved'>('pending');
  const [reviewToDelete, setReviewToDelete] = useState<Review | null>(null);

  const filteredReviews = useMemo(() => {
    return reviews
      .filter(review => review.status === filter)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [reviews, filter]);
  
  const getProductName = (productId: string) => {
    return products.find(p => p.id === productId)?.name || 'Produit inconnu';
  };

  const openDeleteModal = (review: Review) => {
    setReviewToDelete(review);
  };

  const closeDeleteModal = () => {
    setReviewToDelete(null);
  };

  const confirmDelete = () => {
    if (reviewToDelete) {
      deleteReview(reviewToDelete.id);
      closeDeleteModal();
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Gestion des Avis</h1>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 text-sm font-medium ${
              filter === 'pending'
                ? 'border-b-2 border-brand-primary text-brand-primary'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            En attente ({reviews.filter(r => r.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`px-4 py-2 text-sm font-medium ${
              filter === 'approved'
                ? 'border-b-2 border-brand-primary text-brand-primary'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Approuvés ({reviews.filter(r => r.status === 'approved').length})
          </button>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.length > 0 ? (
          filteredReviews.map(review => (
            <div key={review.id} className="bg-white rounded-lg shadow-md p-5">
              <div className="flex flex-col sm:flex-row justify-between sm:items-start">
                <div className="flex-1 mb-4 sm:mb-0">
                  <div className="flex items-center mb-2">
                    <StarRatingDisplay rating={review.rating} />
                    <span className="ml-3 font-bold text-gray-800">{review.author}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1">
                    Pour le produit : <span className="font-semibold text-gray-700">{getProductName(review.productId)}</span>
                  </p>
                  <p className="text-gray-600 italic">"{review.comment}"</p>
                </div>
                <div className="flex items-center space-x-2 flex-shrink-0 self-end sm:self-start">
                  {filter === 'pending' && (
                    <button
                      onClick={() => approveReview(review.id)}
                      className="px-3 py-1 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 transition"
                    >
                      Approuver
                    </button>
                  )}
                  <button
                    onClick={() => openDeleteModal(review)}
                    className="px-3 py-1 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3 text-right">
                Soumis le: {new Date(review.createdAt).toLocaleDateString('fr-FR')}
              </p>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500 py-16">
            <p>Aucun avis dans cette catégorie.</p>
          </div>
        )}
      </div>

       <ConfirmationModal
        isOpen={!!reviewToDelete}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title="Confirmer la suppression"
      >
        <p>Êtes-vous sûr de vouloir supprimer cet avis ?</p>
        <p className="mt-2 text-sm bg-gray-100 p-2 rounded">
          <strong className="font-semibold text-gray-800">"{reviewToDelete?.comment}"</strong>
        </p>
        <p className="mt-2">Cette action est irréversible.</p>
      </ConfirmationModal>
    </div>
  );
};

export default AdminReviews;
