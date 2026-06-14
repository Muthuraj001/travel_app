import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 border-t border-white/5">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Compass className="w-8 h-8 text-tamil-gold" />
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  South India<span className="text-tamil-gold">Travels</span>
                </h3>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Your ultimate guide to exploring the rich heritage, stunning landscapes, 
              and vibrant culture of Tamil Nadu and Kerala.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Youtube, label: 'Youtube' },
              ].map((social) => (
                <button 
                  key={social.label}
                  className="p-2.5 bg-white/5 rounded-lg text-slate-400 hover:text-white 
                          hover:bg-white/10 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Destinations', 'Experiences', 'Gallery', 'About Us'].map((link) => (
                <li key={link}>
                  <button 
                    onClick={scrollToTop}
                    className="text-slate-400 hover:text-tamil-gold transition-colors duration-300 text-sm"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-6">Top Destinations</h4>
            <ul className="space-y-3">
              {['Ooty', 'Munnar', 'Madurai', 'Alleppey', 'Kodaikanal', 'Kochi'].map((dest) => (
                <li key={dest}>
                  <button 
                    onClick={scrollToTop}
                    className="text-slate-400 hover:text-tamil-gold transition-colors duration-300 text-sm"
                  >
                    {dest}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-tamil-gold mt-0.5 flex-shrink-0" />
                <span className="text-slate-400 text-sm">
                  123 Travel Street, Chennai, Tamil Nadu, India - 600001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-tamil-gold flex-shrink-0" />
                <span className="text-slate-400 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-tamil-gold flex-shrink-0" />
                <span className="text-slate-400 text-sm">hello@southindiatravels.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for South India
              <p> @ developed by Muthuraj P </p>
            </p>
            <p className="text-slate-500 text-sm">
              © 2026 South India Travels. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-3 bg-gradient-to-r from-tamil-orange to-kerala-green 
                 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 
                 hover:scale-110 z-40"
        aria-label="Back to top"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;