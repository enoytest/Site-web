import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { Product, Promotion } from '../../types';

const emptyProduct: Product = {
  id: '',
  name: '',
  price: 0,
  stock: 0,
  shortDescription: '',
  description: '',
  highlights: [],
  category: '',
  images: [],
  isAvailable: true,
  promotion: {
    isActive: false,
    title: '',
    startDate: '',
    endDate: '',
    urgencyText: '',
    badge: '',
  },
  status: 'active',
};

const Input: React.FC<{name: string, label: string, value: any, onChange: any, type?: string, required?: boolean, step?: string}> = 
  ({name, label, value, onChange, type='text', required=false, step}) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
        <input type={type} id={name} name={name} value={value} onChange={onChange} required={required} step={step} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"/>
    </div>
  );

const AdminProductForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addProduct, updateProduct, categories } = useAppContext();
  const [product, setProduct] = useState<Product>(emptyProduct);
  const [dateError, setDateError] = useState<string | null>(null);
  const isEditing = Boolean(id);

  useEffect(() => {
    if (categories.length > 0 && !isEditing) {
        setProduct(p => ({ ...p, category: categories[0].name }));
    }
  }, [categories, isEditing]);


  useEffect(() => {
    if (isEditing) {
      const existingProduct = products.find(p => p.id === id);
      if (existingProduct) {
        // Ensure promotion dates are correctly formatted for the input[type=date]
        const formattedProduct = {
          ...existingProduct,
          promotion: {
            ...existingProduct.promotion,
            startDate: existingProduct.promotion.startDate ? new Date(existingProduct.promotion.startDate).toISOString().split('T')[0] : '',
            endDate: existingProduct.promotion.endDate ? new Date(existingProduct.promotion.endDate).toISOString().split('T')[0] : '',
          }
        };
        setProduct(formattedProduct);
      }
    }
  }, [id, products, isEditing]);

  useEffect(() => {
    const { startDate, endDate } = product.promotion;
    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
      setDateError('La date de fin doit être postérieure à la date de début.');
    } else {
      setDateError(null);
    }
  }, [product.promotion.startDate, product.promotion.endDate]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
        const checked = (e.target as HTMLInputElement).checked;
        setProduct(prev => ({ ...prev, [name]: checked }));
    } else {
        setProduct(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value) : value }));
    }
  };
  
  const handlePromoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value, type, checked } = e.target;

      let dateValue = value;
      if (type === 'date' && value) {
        // Store date as UTC to avoid timezone issues
        dateValue = new Date(value).toISOString();
      }

      setProduct(prev => ({
          ...prev,
          promotion: {
              ...prev.promotion,
              [name]: type === 'checkbox' ? checked : dateValue
          }
      }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      files.forEach((file: File) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setProduct(prev => ({
            ...prev,
            images: [...prev.images, reader.result as string],
          }));
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleRemoveImage = (index: number) => {
    setProduct(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(dateError) {
        alert("Veuillez corriger les erreurs avant de soumettre.");
        return;
    }

    if (isEditing) {
      updateProduct(product);
    } else {
      addProduct(product);
    }
    navigate('/admin/products');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">{isEditing ? 'Modifier le Produit' : 'Ajouter un Produit'}</h1>
      <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-lg shadow-md">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input name="name" label="Nom du produit" value={product.name} onChange={handleChange} required/>
            <Input name="price" label="Prix (XAF)" value={product.price} onChange={handleChange} type="number" required/>
        </div>
        
        <Input name="shortDescription" label="Description courte" value={product.shortDescription} onChange={handleChange} required/>
        <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description complète</label>
            <textarea id="description" name="description" value={product.description} onChange={handleChange} rows={5} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"/>
        </div>

        <div>
            <label htmlFor="highlights" className="block text-sm font-medium text-gray-700">Points forts (séparés par une virgule)</label>
            <input type="text" id="highlights" name="highlights" value={product.highlights.join(', ')} onChange={(e) => setProduct(p => ({...p, highlights: e.target.value.split(',').map(s => s.trim())}))} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"/>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">Catégorie</label>
                <select id="category" name="category" value={product.category} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary">
                    {categories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                </select>
            </div>
            <Input name="stock" label="Quantité en stock" value={product.stock} onChange={handleChange} type="number" required/>
        </div>
        
        <div className="flex items-center">
            <input id="isAvailable" name="isAvailable" type="checkbox" checked={product.isAvailable} onChange={handleChange} className="h-4 w-4 text-brand-primary border-gray-300 rounded focus:ring-brand-primary"/>
            <label htmlFor="isAvailable" className="ml-2 block text-sm text-gray-900">Visible sur la boutique</label>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Images du produit</label>
          <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex text-sm text-gray-600">
                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-brand-primary hover:text-red-800 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-primary">
                  <span>Télécharger des fichiers</span>
                  <input id="file-upload" name="file-upload" type="file" multiple accept="image/*" className="sr-only" onChange={handleImageChange} />
                </label>
                <p className="pl-1">ou glissez-déposez</p>
              </div>
              <p className="text-xs text-gray-500">PNG, JPG, GIF jusqu'à 10MB</p>
            </div>
          </div>
          {product.images.length > 0 && (
            <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {product.images.map((image, index) => (
                <div key={index} className="relative group">
                  <img src={image} alt={`Aperçu ${index}`} className="h-24 w-24 object-cover rounded-md shadow-md"/>
                  <button 
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="absolute top-0 right-0 -mt-2 -mr-2 bg-red-600 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Supprimer l'image"
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Promotion Section */}
        <div className="border-t pt-6">
            <h2 className="text-xl font-semibold mb-4">Gestion de la Promotion</h2>
            <div className="flex items-center mb-4">
                 <input id="isActive" name="isActive" type="checkbox" checked={product.promotion.isActive} onChange={handlePromoChange} className="h-4 w-4 text-brand-primary border-gray-300 rounded focus:ring-brand-primary"/>
                <label htmlFor="isActive" className="ml-2 block text-sm font-medium text-gray-900">Activer la promotion</label>
            </div>
            {product.promotion.isActive && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input name="title" label="Titre de la promo" value={product.promotion.title || ''} onChange={handlePromoChange}/>
                    <Input name="badge" label="Badge (ex: -20%)" value={product.promotion.badge || ''} onChange={handlePromoChange}/>
                    <div>
                        <Input name="startDate" label="Date de début" value={product.promotion.startDate?.split('T')[0] || ''} onChange={handlePromoChange} type="date"/>
                    </div>
                    <div>
                        <Input name="endDate" label="Date de fin" value={product.promotion.endDate?.split('T')[0] || ''} onChange={handlePromoChange} type="date"/>
                        {dateError && <p className="text-red-500 text-xs mt-1">{dateError}</p>}
                    </div>
                    <div className="md:col-span-2">
                      <Input name="urgencyText" label="Texte d'urgence" value={product.promotion.urgencyText || ''} onChange={handlePromoChange}/>
                    </div>
                </div>
            )}
        </div>

        <div className="flex justify-end space-x-4">
            <button type="button" onClick={() => navigate('/admin/products')} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Annuler</button>
            <button type="submit" disabled={!!dateError} className="px-4 py-2 bg-brand-primary text-white rounded-md hover:bg-red-800 disabled:bg-gray-400 disabled:cursor-not-allowed">{isEditing ? 'Mettre à jour' : 'Créer le produit'}</button>
        </div>
      </form>
    </div>
  );
};

export default AdminProductForm;