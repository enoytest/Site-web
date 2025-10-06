import React, { useState, useRef, MouseEvent } from 'react';

interface ImageGalleryProps {
  images: string[];
  productName: string;
  isOutOfStock: boolean;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, productName, isOutOfStock }) => {
  const [mainImage, setMainImage] = useState(images[0] || '');
  const [isZooming, setIsZooming] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const mainImageRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (mainImageRef.current) {
      const { left, top, width, height } = mainImageRef.current.getBoundingClientRect();
      const x = ((e.pageX - left) / width) * 100;
      const y = ((e.pageY - top) / height) * 100;
      setZoomPosition({ x, y });
    }
  };

  if (!images || images.length === 0) {
    return <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">No Image</div>;
  }

  return (
    <div className="relative">
      <div 
        ref={mainImageRef}
        className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4 shadow-lg relative group"
        onMouseEnter={() => !isOutOfStock && setIsZooming(true)}
        onMouseLeave={() => !isOutOfStock && setIsZooming(false)}
        onMouseMove={handleMouseMove}
      >
        <img 
            key={mainImage}
            src={mainImage} 
            alt={productName} 
            className={`w-full h-full object-cover animate-fade-in ${isZooming ? 'opacity-0' : 'opacity-100'}`}
        />
        {isZooming && !isOutOfStock && (
            <div
                className="hidden md:block absolute inset-0 pointer-events-none cursor-crosshair"
                style={{
                    backgroundImage: `url(${mainImage})`,
                    backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '250%', // Zoom level
                }}
            />
        )}
         {isOutOfStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
                <span className="text-white text-2xl font-bold px-6 py-2 border-2 border-white rounded">Épuisé</span>
            </div>
        )}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setMainImage(img)}
            className={`aspect-square rounded-md overflow-hidden border-2 transition-colors ${mainImage === img ? 'border-brand-primary' : 'border-transparent hover:border-gray-300'}`}
            aria-label={`View image ${index + 1} of ${productName}`}
          >
            <img src={img} alt={`${productName} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;