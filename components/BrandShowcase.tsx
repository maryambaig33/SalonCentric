
import React from 'react';

const BrandLogo: React.FC<{ name: string; imageUrl: string }> = ({ name, imageUrl }) => (
    <div className="flex justify-center items-center p-4">
        <img src={imageUrl} alt={name} className="h-10 object-contain grayscale hover:grayscale-0 transition-all duration-300" />
    </div>
);

const BrandShowcase: React.FC = () => {
  const brands = [
    { name: 'Redken', imageUrl: 'https://via.placeholder.com/150x50/cccccc/000000?text=REDKEN' },
    { name: 'Matrix', imageUrl: 'https://via.placeholder.com/150x50/cccccc/000000?text=MATRIX' },
    { name: 'Olaplex', imageUrl: 'https://via.placeholder.com/150x50/cccccc/000000?text=OLAPLEX' },
    { name: 'Pureology', imageUrl: 'https://via.placeholder.com/150x50/cccccc/000000?text=PUREOLOGY' },
    { name: 'L\'Oréal', imageUrl: 'https://via.placeholder.com/150x50/cccccc/000000?text=L\'ORÉAL' },
    { name: 'Wella', imageUrl: 'https://via.placeholder.com/150x50/cccccc/000000?text=WELLA' },
  ];

  return (
    <div className="bg-gray-100">
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-8">Shop Top Brands</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
          {brands.map((brand) => (
            <BrandLogo key={brand.name} name={brand.name} imageUrl={brand.imageUrl} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrandShowcase;
