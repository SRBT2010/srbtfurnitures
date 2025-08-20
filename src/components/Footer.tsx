import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-amber-900 text-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-16 h-12 bg-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">SRBT</span>
              </div>
              <span className="text-xl font-bold">FurniCraft</span>
            </div>
            <p className="text-amber-200 leading-relaxed">
              Creating beautiful, functional furniture that transforms your living spaces with style and comfort.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-amber-400" />
                <span className="text-amber-200">Ramuvengali@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-amber-400" />
                <span className="text-amber-200">+91 99122 39808</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-amber-400" />
                <span className="text-amber-200">SRBT Furnitures, TSN colony,Visakhapatnam.</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <div className="grid grid-cols-2 gap-2 text-amber-200">
              <span>Almirah</span>
              <span>Chairs</span>
              <span>Beds</span>
              <span>Divan</span>
              <span>Laptop Tables</span>
              <span>Reception Tables</span>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-800 mt-8 pt-8 text-center text-amber-300">
          <p>&copy; 2025 SRBT FurniCraft. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;