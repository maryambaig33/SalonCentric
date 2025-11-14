
import React from 'react';

interface CategoryCardProps {
  title: string;
  imageUrl: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, imageUrl }) => (
  <a href="#" className="group relative block overflow-hidden rounded-lg">
    <img src={imageUrl} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <h3 className="text-white text-xl font-bold tracking-wider">{title}</h3>
    </div>
  </a>
);

const CategoryHighlights: React.FC = () => {
  const categories = [
    { title: 'HAIR COLOR', imageUrl: 'https://picsum.photos/seed/haircolor/500/500' },
    { title: 'HAIR CARE', imageUrl: 'https://picsum.photos/seed/haircare/500/500' },
    { title: 'STYLING', imageUrl: 'https://picsum.photos/seed/styling/500/500' },
    { title: 'TOOLS', imageUrl: 'https://picsum.photos/seed/tools/500/500' },
    { title: 'NAILS', imageUrl: 'https://picsum.photos/seed/nails/500/500' },
    { title: 'BARBER', imageUrl: 'https://picsum.photos/seed/barber/500/500' },
  ];

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((cat) => (
            <CategoryCard key={cat.title} title={cat.title} imageUrl={cat.imageUrl} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryHighlights;
