import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import WhatsAppButton from '../components/WhatsAppButton';
import CountdownTimer from '../components/CountdownTimer';
import ProductCard from '../components/ProductCard';
import ImageGallery from '../components/ImageGallery';

const StarRating: React.FC<{ rating: number, setRating?: (rating: number) => void }> = ({ rating, setRating }) => {
  const [hoverRating, setHoverRating] = useState(0);
  const isInteractive = !!setRating;

  return (
    <div className={`flex items-center ${isInteractive ? 'cursor-pointer' : ''}`}>
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        return (
          <span
            key={index}
            className="text-2xl"
            onClick={() => isInteractive && setRating(starValue)}
            onMouseEnter={() => isInteractive && setHoverRating(starValue)}
            onMouseLeave={() => isInteractive && setHoverRating(0)}
          >
            <ion-icon
              name={starValue <= (hoverRating || rating) ? 'star' : 'star-outline'}
              class={`transition-colors ${starValue <= (hoverRating || rating) ? 'text-brand-secondary' : 'text-gray-600'}`}
            ></ion-icon>
          </span>
        );
      })}
    </div>
  );
};

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, reviews, addReview } = useAppContext();
  
  const product = products.find(p => p.id === id && p.status === 'active');

  // Review state
  const [hasSubmitted, setHasSubmitted] = useState(() => {
    return localStorage.getItem(`review_submitted_${id}`) === 'true';
  });
  const [reviewAuthor, setReviewAuthor] = useState('Anonyme');
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    setHasSubmitted(localStorage.getItem(`review_submitted_${id}`) === 'true');
     window.scrollTo(0, 0);
  }, [id, product]);

  const approvedReviews = useMemo(() => {
    return reviews.filter(r => r.productId === id && r.status === 'approved');
  }, [reviews, id]);

  const averageRating = useMemo(() => {
    if (approvedReviews.length === 0) return 0;
    const total = approvedReviews.reduce((acc, review) => acc + review.rating, 0);
    return total / approvedReviews.length;
  }, [approvedReviews]);

  if (!product) {
    return <div className="text-center py-20">Produit non trouvé.</div>;
  }
  
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewRating === 0) {
      setReviewError('Veuillez sélectionner une note.');
      return;
    }
    if (reviewComment.trim() === '') {
      setReviewError('Veuillez laisser un commentaire.');
      return;
    }
    setReviewError('');
    
    addReview({
      productId: product.id,
      author: reviewAuthor.trim() === '' ? 'Anonyme' : reviewAuthor,
      rating: reviewRating,
      comment: reviewComment,
    });
    
    localStorage.setItem(`review_submitted_${id}`, 'true');
    setHasSubmitted(true);
  };

  const relatedProducts = products.filter(p => p.status === 'active' && p.category === product.category && p.id !== product.id).slice(0, 4);
  const isOutOfStock = !product.isAvailable || product.stock <= 0;

  return (
    <div className="bg-brand-dark">
        {/* Sticky Breadcrumb */}
        <div className="sticky top-20 bg-brand-dark/80 backdrop-blur-md z-30 shadow-sm border-b border-white/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <nav aria-label="Breadcrumb" className="py-3">
                    <ol className="flex items-center space-x-2 text-sm text-gray-400 overflow-x-auto whitespace-nowrap">
                    <li>
                        <Link to="/" className="hover:text-brand-primary transition-colors">Accueil</Link>
                    </li>
                    <li>
                        <svg className="h-5 w-5 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
                        </svg>
                    </li>
                    <li>
                        <Link to="/shop" className="hover:text-brand-primary transition-colors">{product.category}</Link>
                    </li>
                    <li>
                        <svg className="h-5 w-5 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
                        </svg>
                    </li>
                    <li>
                        <span className="font-medium text-gray-200 truncate">{product.name}</span>
                    </li>
                    </ol>
                </nav>
            </div>
        </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <ImageGallery images={product.images} productName={product.name} isOutOfStock={isOutOfStock} />

          {/* Product Info */}
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white font-display mb-3">{product.name}</h1>
            
            {approvedReviews.length > 0 && (
                <div className="flex items-center mb-3">
                    <StarRating rating={averageRating} />
                    <a href="#reviews-section" className="ml-2 text-sm text-gray-400 hover:text-brand-primary transition-colors">({approvedReviews.length} avis)</a>
                </div>
            )}
            
            <p className="text-4xl font-bold text-brand-secondary mb-4">{product.price.toLocaleString('fr-CM')} XAF</p>
            
            <p className="text-gray-300 mb-6 leading-relaxed">{product.description}</p>
            
            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-2 text-brand-light-text">Points forts :</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-1">
                {product.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            </div>
            
            <CountdownTimer promotion={product.promotion} />

            {!isOutOfStock ? (
                <WhatsAppButton productName={product.name} className="w-full text-lg">
                    Contacter sur WhatsApp
                </WhatsAppButton>
            ) : (
                <button disabled className="w-full text-lg inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-gray-600 rounded-lg cursor-not-allowed">
                    Actuellement indisponible
                </button>
            )}

            <div className="mt-6 text-sm text-gray-400">
              <span className="font-semibold">Catégorie:</span>{' '}
              <Link to="/shop" className="text-brand-primary hover:underline">{product.category}</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section id="reviews-section" className="bg-brand-surface border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white font-display text-center mb-12">Avis des Clients</h2>
            
            <div className="bg-brand-dark p-6 rounded-lg shadow-md border border-white/10 mb-12">
              {hasSubmitted ? (
                <div className="text-center text-green-400">
                  <h3 className="text-xl font-bold mb-2">Merci pour votre avis !</h3>
                  <p>Votre commentaire a été soumis et sera publié après approbation.</p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <h3 className="text-xl font-bold text-brand-light-text">Laissez votre avis</h3>
                  <div>
                    <label htmlFor="reviewAuthor" className="block text-sm font-medium text-gray-300">Votre nom (facultatif)</label>
                    <input type="text" id="reviewAuthor" value={reviewAuthor} onChange={e => setReviewAuthor(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-brand-surface border border-white/20 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary text-white"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Votre note</label>
                    <StarRating rating={reviewRating} setRating={setReviewRating} />
                  </div>
                  <div>
                    <label htmlFor="reviewComment" className="block text-sm font-medium text-gray-300">Votre commentaire</label>
                    <textarea id="reviewComment" value={reviewComment} onChange={e => setReviewComment(e.target.value)} rows={4} className="mt-1 block w-full px-3 py-2 bg-brand-surface border border-white/20 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary text-white" required></textarea>
                  </div>
                  {reviewError && <p className="text-red-400 text-sm">{reviewError}</p>}
                  <button type="submit" className="w-full px-4 py-2 font-semibold text-white bg-brand-primary rounded-md hover:brightness-90 transition-all duration-150 transform active:scale-95">
                    Soumettre mon avis
                  </button>
                </form>
              )}
            </div>

            <div>
              {approvedReviews.length > 0 ? (
                <div className="space-y-8">
                  {approvedReviews.map(review => (
                    <div key={review.id} className="p-6 bg-brand-dark rounded-lg shadow-md border border-white/10">
                       <div className="flex items-center mb-2">
                          <StarRating rating={review.rating} />
                          <p className="ml-4 font-bold text-brand-light-text">{review.author}</p>
                        </div>
                        <p className="text-sm text-gray-400 mb-3">
                          Soumis le {new Date(review.createdAt).toLocaleDateString('fr-FR')}
                        </p>
                        <p className="text-gray-300 italic leading-relaxed">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">Aucun avis approuvé pour ce produit pour le moment.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      
      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="bg-brand-dark py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-10 text-white font-display">Produits Similaires</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;