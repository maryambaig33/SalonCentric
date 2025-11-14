
import React from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductCarouselProps {
  title: string;
  products: Product[];
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ title, products }) => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-8">{title}</h2>
      <div className="flex overflow-x-auto space-x-6 pb-4 -mx-4 px-4">
        {products.map((product) => (
          <div key={product.id} className="flex-shrink-0 w-64 md:w-72">
            <ProductCard product={product} />
          </div>
        ))}
        <div className="flex-shrink-0 w-1 md:w-4"></div>
      </div>
    </div>
  );
};

export default ProductCarousel;
