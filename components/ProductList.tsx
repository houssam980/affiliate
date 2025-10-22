
import React from 'react';
import type { Product } from '../types';

const products: Product[] = [
  {
    id: 1,
    name: 'Revitalizing Face Cleanser',
    category: 'Skincare',
    price: '$32.00',
    imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&h=800&fit=crop',
  },
  {
    id: 2,
    name: 'Daily Fortitude Multivitamin',
    category: 'Supplements',
    price: '$45.00',
    imageUrl: 'https://images.unsplash.com/photo-1628102490520-d3936775d799?q=80&w=800&h=800&fit=crop',
  },
  {
    id: 3,
    name: 'Precision Safety Razor',
    category: 'Grooming Tools',
    price: '$75.00',
    imageUrl: 'https://images.unsplash.com/photo-1621607512214-6c349033ann9?q=80&w=800&h=800&fit=crop',
  },
  {
    id: 4,
    name: 'Hydrating Age-Defense Moisturizer',
    category: 'Skincare',
    price: '$50.00',
    imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f168a2d0c1?q=80&w=800&h=800&fit=crop',
  },
];


const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
    return (
        <div className="group relative bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
            <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
            </div>
            <div className="p-6">
                <h3 className="text-sm font-medium text-amber-400">{product.category}</h3>
                <p className="mt-1 text-lg font-semibold text-white">{product.name}</p>
                <p className="mt-2 text-xl font-bold text-white">{product.price}</p>
                <button className="mt-4 w-full bg-gray-700 text-white font-bold py-2 px-4 rounded-md hover:bg-amber-400 hover:text-gray-900 transition-colors duration-300">
                    Shop Now
                </button>
            </div>
        </div>
    );
};


const ProductList: React.FC = () => {
  return (
    <section className="bg-gray-900 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">CURATED FOR EXCELLENCE</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Shop our best-sellers and discover your new routine.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;
