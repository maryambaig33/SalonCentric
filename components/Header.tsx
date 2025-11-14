
import React, { useState } from 'react';
import SearchIcon from './icons/SearchIcon';
import UserIcon from './icons/UserIcon';
import CartIcon from './icons/CartIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';
import MenuIcon from './icons/MenuIcon';
import CloseIcon from './icons/CloseIcon';

const NavLink: React.FC<{ children: React.ReactNode; hasDropdown?: boolean }> = ({ children, hasDropdown }) => (
  <a href="#" className="flex items-center text-white hover:text-pink-300 transition-colors duration-200 py-4 font-medium">
    {children}
    {hasDropdown && <ChevronDownIcon className="ml-1 h-4 w-4" />}
  </a>
);

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Shop by Category', dropdown: true },
    { name: 'Brands', dropdown: true },
    { name: 'Deals', dropdown: true },
    { name: 'Education', dropdown: true },
    { name: 'Inspiration', dropdown: false },
  ];

  return (
    <header className="relative bg-white shadow-md">
      <div className="bg-gray-100 text-center py-2 text-sm font-semibold text-gray-700">
        FREE SHIPPING ON ALL ORDERS $75+
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <a href="#" className="text-3xl font-bold text-indigo-800 tracking-tight">
              SalonCentric
            </a>
          </div>

          <div className="hidden lg:flex flex-1 mx-8 max-w-xl">
            <div className="relative w-full">
              <input
                type="search"
                placeholder="Search products, brands, etc."
                className="w-full border border-gray-300 rounded-full py-2 pl-4 pr-12 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                <SearchIcon className="h-5 w-5 text-gray-500" />
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-6">
             <a href="#" className="hidden sm:flex items-center text-sm font-medium text-gray-700 hover:text-indigo-800">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Find a Store
            </a>
            <a href="#" className="flex items-center text-sm font-medium text-gray-700 hover:text-indigo-800">
              <UserIcon className="h-6 w-6 mr-1" />
              <span className="hidden md:inline">Sign In</span>
            </a>
            <a href="#" className="relative flex items-center text-sm font-medium text-gray-700 hover:text-indigo-800">
              <CartIcon className="h-6 w-6" />
              <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">0</span>
            </a>
            <button
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      <nav className="hidden lg:flex bg-indigo-800">
        <div className="container mx-auto px-4 flex justify-center space-x-10">
          {navItems.map(item => <NavLink key={item.name} hasDropdown={item.dropdown}>{item.name}</NavLink>)}
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-indigo-800 shadow-lg z-20">
          <div className="container mx-auto px-4 py-4">
             <div className="relative mb-4">
              <input
                type="search"
                placeholder="Search..."
                className="w-full border border-gray-300 rounded-full py-2 pl-4 pr-12 text-gray-700 bg-white focus:outline-none"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                <SearchIcon className="h-5 w-5 text-gray-500" />
              </div>
            </div>
            <nav className="flex flex-col space-y-2">
              {navItems.map(item => (
                <a key={item.name} href="#" className="flex justify-between items-center text-white hover:text-pink-300 p-2 rounded-md">
                  <span>{item.name}</span>
                  {item.dropdown && <ChevronDownIcon className="h-4 w-4 transform -rotate-90" />}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
