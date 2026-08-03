import React from 'react';
import { Stethoscope, Menu, X } from 'lucide-react';

const Navbar = ({ isMenuOpen, setIsMenuOpen }) => {
  const navLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Services', href: '#services' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center text-medical-dark font-bold text-xl">
            <Stethoscope className="h-8 w-8 mr-2 text-medical" />
            Dr. Martin
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-gray-700 hover:text-medical transition font-medium"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-medical text-white px-6 py-2 rounded-full hover:bg-medical-dark transition font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Prendre RDV
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-medical focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-medical hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="block w-full text-center mt-4 bg-medical text-white px-4 py-3 rounded-md font-semibold hover:bg-medical-dark"
              onClick={() => setIsMenuOpen(false)}
            >
              Prendre RDV
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
