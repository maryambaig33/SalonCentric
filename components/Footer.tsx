
import React from 'react';
import FacebookIcon from './icons/FacebookIcon';
import InstagramIcon from './icons/InstagramIcon';
import YoutubeIcon from './icons/YoutubeIcon';
import PinterestIcon from './icons/PinterestIcon';

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <li>
    <a href={href} className="text-gray-400 hover:text-white transition-colors duration-200">
      {children}
    </a>
  </li>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="col-span-1 lg:col-span-2 mb-6 md:mb-0">
            <h3 className="text-lg font-semibold mb-4">Stay Connected</h3>
            <p className="text-gray-400 mb-4">Get the latest news, deals, and inspiration from SalonCentric.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="w-full rounded-l-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
              <button className="bg-pink-600 text-white font-bold px-6 py-2 rounded-r-md hover:bg-pink-700 transition-colors">
                Sign Up
              </button>
            </form>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <FooterLink href="#">Contact Us</FooterLink>
              <FooterLink href="#">Shipping</FooterLink>
              <FooterLink href="#">Returns</FooterLink>
              <FooterLink href="#">FAQs</FooterLink>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">About Us</h3>
            <ul className="space-y-2">
              <FooterLink href="#">Our Story</FooterLink>
              <FooterLink href="#">Careers</FooterLink>
              <FooterLink href="#">Store Locator</FooterLink>
              <FooterLink href="#">Affiliate Program</FooterLink>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">My Account</h3>
            <ul className="space-y-2">
              <FooterLink href="#">Sign In / Register</FooterLink>
              <FooterLink href="#">Order History</FooterLink>
              <FooterLink href="#">My Profile</FooterLink>
              <FooterLink href="#">Credit Account</FooterLink>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-4 mb-4 md:mb-0">
            <a href="#" className="text-gray-400 hover:text-white"><FacebookIcon /></a>
            <a href="#" className="text-gray-400 hover:text-white"><InstagramIcon /></a>
            <a href="#" className="text-gray-400 hover:text-white"><YoutubeIcon /></a>
            <a href="#" className="text-gray-400 hover:text-white"><PinterestIcon /></a>
          </div>
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} SalonCentric, a subsidiary of L'Oréal USA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
