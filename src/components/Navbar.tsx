import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Bug } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-light shadow-md py-2' : 'bg-brand-light py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-dark rounded-lg flex items-center justify-center">
                <Bug className="text-white w-6 h-6" />
              </div>
              <span className="font-heading font-bold text-2xl text-brand-dark tracking-tight">
                Saela<span className="font-light">Pest</span>
              </span>
            </a>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8">
            <a href="#services" className="text-brand-dark font-medium hover:text-brand-orange transition-colors">Pest & Rodent</a>
            <a href="#commercial" className="text-brand-dark font-medium hover:text-brand-orange transition-colors">Commercial</a>
            <a href="#locations" className="text-brand-dark font-medium hover:text-brand-orange transition-colors">Locations</a>
            <a href="#about" className="text-brand-dark font-medium hover:text-brand-orange transition-colors">Why Us</a>
          </nav>

          {/* Contact & CTA */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="tel:877-237-0828" className="flex items-center gap-2 text-brand-dark font-heading font-semibold text-lg hover:text-brand-orange transition-colors">
              <Phone className="w-5 h-5" />
              877-237-0828
            </a>
            <a href="#quote" className="bg-brand-dark text-white px-6 py-2.5 rounded-full font-heading font-semibold hover:bg-opacity-90 transition-all hover:shadow-lg hover:-translate-y-0.5">
              Get Pricing
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-brand-dark focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-brand-light absolute top-full left-0 w-full shadow-xl border-t border-brand-dark/10"
        >
          <div className="px-4 pt-2 pb-6 space-y-1">
            <a href="#services" className="block px-3 py-3 text-brand-dark font-medium text-lg border-b border-brand-dark/10">Pest & Rodent</a>
            <a href="#commercial" className="block px-3 py-3 text-brand-dark font-medium text-lg border-b border-brand-dark/10">Commercial</a>
            <a href="#locations" className="block px-3 py-3 text-brand-dark font-medium text-lg border-b border-brand-dark/10">Locations</a>
            <a href="#about" className="block px-3 py-3 text-brand-dark font-medium text-lg border-b border-brand-dark/10">Why Us</a>
            <div className="pt-6 flex flex-col gap-4">
              <a href="tel:877-237-0828" className="flex items-center justify-center gap-2 text-brand-dark font-heading font-semibold text-xl">
                <Phone className="w-6 h-6" />
                877-237-0828
              </a>
              <a href="#quote" className="bg-brand-dark text-white text-center px-6 py-3 rounded-full font-heading font-semibold text-lg">
                Get Pricing
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
