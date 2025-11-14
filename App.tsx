
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryHighlights from './components/CategoryHighlights';
import ProductCarousel from './components/ProductCarousel';
import BrandShowcase from './components/BrandShowcase';
import Footer from './components/Footer';
import { trendingProducts, newArrivals } from './data';

const App: React.FC = () => {
  return (
    <div className="bg-white text-gray-800 antialiased">
      <Header />
      <main>
        <Hero />
        <CategoryHighlights />
        <ProductCarousel title="Trending Now" products={trendingProducts} />
        <ProductCarousel title="New Arrivals" products={newArrivals} />
        <BrandShowcase />
      </main>
      <Footer />
    </div>
  );
};

export default App;
