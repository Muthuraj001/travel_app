import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, MapPin, Compass } from 'lucide-react';

const Navbar = ({ scrollY }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isScrolled = scrollY > 50;

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Tamil Nadu', href: '#tamil-nadu' },
    { name: 'Kerala', href: '#kerala' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Gallery', href: '#gallery' },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Compass className="w-8 h-8 text-tamil-gold group-hover:rotate-45 transition-transform duration-500" />
              <div className="absolute inset-0 bg-tamil-gold/20 blur-xl rounded-full" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-display font-bold text-white tracking-wide">
                South India<span className="text-tamil-gold">Travels</span>
              </h1>
              <p className="text-xs text-slate-400 -mt-1">Tamil Nadu & Kerala</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white 
                           hover:bg-white/10 rounded-lg transition-all duration-300
                           relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 
                               bg-gradient-to-r from-tamil-gold to-kerala-teal 
                               group-hover:w-full transition-all duration-300" />
              </button>
            ))}
            <button className="ml-4 px-6 py-2.5 bg-gradient-to-r from-tamil-orange to-kerala-green 
                             text-white font-semibold rounded-full hover:shadow-lg 
                             hover:shadow-tamil-orange/30 transition-all duration-300 
                             transform hover:scale-105 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Plan Trip
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white 
                     hover:bg-white/10 transition-all duration-300"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${
        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-slate-900/95 backdrop-blur-xl border-t border-white/10 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white 
                       hover:bg-white/10 rounded-lg transition-all duration-300"
            >
              {link.name}
            </button>
          ))}
          <button className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-tamil-orange to-kerala-green 
                          text-white font-semibold rounded-full flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4" />
            Plan Your Trip
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;