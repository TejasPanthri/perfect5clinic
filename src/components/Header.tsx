import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';

interface HeaderProps {
  onBookClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#hero-section' },
    { label: 'About', href: '#about-section' },
    { label: 'Treatments', href: '#treatments-section' },
    { label: 'Why Choose Us', href: '#why-choose-section' },
    { label: 'Patient FAQs', href: '#faqs-section' }
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 select-none ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-brand-beige-100/50 shadow-sm py-3.5' : 'bg-transparent py-5'}`}
        id="app-header"
      >
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          {/* Logo Brand */}
          <a
            href="#hero-section"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero-section');
            }}
            className="flex items-center gap-2 group"
            id="brand-logo-link"
          >
            <div className="h-9 w-9 bg-brand-dark-900 group-hover:bg-brand-gold-500 rounded-xl flex items-center justify-center text-brand-gold-300 transition-colors">
              <span className="font-serif text-lg font-bold tracking-tighter">P5</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-md font-semibold tracking-wider text-brand-dark-900 group-hover:text-brand-gold-600 transition-colors">
                Perfect 5 Clinic
              </span>
              <span className="text-[8px] font-mono tracking-widest text-brand-gold-600 uppercase font-bold leading-none">
                Dermatology & Aesthetics
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-brand-dark-700">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="hover:text-brand-gold-500 transition-colors py-2 relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-gold-400 transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Header Controls */}
          <div className="flex items-center gap-3">
            {/* Main Action Button */}
            <button
              onClick={onBookClick}
              className="hidden sm:inline-flex py-2.5 px-5 select-none rounded-full bg-brand-dark-900 hover:bg-brand-dark-800 text-white font-semibold text-[10px] uppercase tracking-widest transition-colors scale-100 hover:scale-[1.03] active:scale-95"
              id="header-book-btn"
            >
              Book Consultation
            </button>

            {/* Mobile Hamburger toggle button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-brand-dark-850 hover:bg-brand-beige-50 rounded-full transition-colors"
              id="mobile-menu-toggle"
              aria-label="Toggle mobile menu"
            >
              <Icon name={mobileMenuOpen ? 'X' : 'Menu'} size={20} />
            </button>
          </div>
        </div>

        {/* Mobile slide-down navigation menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-brand-beige-100 shadow-xl overflow-hidden font-sans"
              id="mobile-navigation-drawer"
            >
              <div className="px-6 py-8 flex flex-col gap-5 text-sm uppercase font-semibold tracking-wider text-brand-dark-800">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="hover:text-brand-gold-500 transition-colors pb-1 border-b border-brand-beige-50"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="flex flex-col gap-3 pt-4 border-t border-brand-beige-100">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onBookClick();
                    }}
                    className="w-full py-3.5 px-4 bg-brand-dark-900 hover:bg-brand-dark-800 text-white font-semibold text-xs tracking-widest rounded-xl transition-all"
                  >
                    BOOK CONSULTATION NOW
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacing spacer to prevent content shift when header is relative/sticky */}
      <div className="h-[64px] bg-transparent" />
    </>
  );
};
