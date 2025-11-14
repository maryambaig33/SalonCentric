
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gray-900">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="https://picsum.photos/seed/salon-hero/1600/600"
          alt="Salon background"
        />
        <div className="absolute inset-0 bg-black opacity-40"></div>
      </div>
      <div className="relative container mx-auto px-4 py-24 sm:py-32 lg:py-48 text-center text-white">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
          Unleash Your Creativity
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl">
          Discover the latest trends and top professional brands to elevate your craft.
        </p>
        <div className="mt-8">
          <a
            href="#"
            className="inline-block bg-pink-600 text-white font-bold py-3 px-8 rounded-full hover:bg-pink-700 transition-transform transform hover:scale-105 duration-300"
          >
            Shop New Arrivals
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
