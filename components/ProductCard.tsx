
import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden h-full flex flex-col">
       {product.isNew && (
        <div className="absolute top-2 left-2 bg-pink-600 text-white text-xs font-bold px-2 py-1 rounded">NEW</div>
      )}
      <a href="#" className="block aspect-w-1 aspect-h-1 w-full overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:opacity-75 transition-opacity"
        />
      </a>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-sm font-semibold text-gray-500">{product.brand}</h3>
        <p className="mt-1 text-md font-medium text-gray-900 flex-grow">
           <a href="#">
             <span aria-hidden="true" className="absolute inset-0" />
             {product.name}
           </a>
        </p>
        <p className="mt-2 text-lg font-bold text-gray-900">{product.price}</p>
      </div>
      <div className="p-4 pt-0">
         <button className="w-full bg-indigo-800 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-900 transition-colors duration-300">
            Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
