import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingBag, Search, Globe, Menu, X, Sun, Moon } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../utils/cn';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { items, setIsCartOpen } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  const navLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.products'), href: '#products' },
    { name: t('nav.multimedia'), href: '#multimedia' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        isScrolled ? 'bg-luxe-bg/80 backdrop-blur-md py-4 border-b border-luxury-gold/20' : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-luxe-text hover:text-luxury-gold transition-colors">
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="font-serif text-2xl tracking-widest text-luxury-gold">
              LUXE PERFUME
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex gap-6 text-sm uppercase tracking-wider opacity-80">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-luxe-text hover:text-luxury-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button 
              onClick={toggleTheme} 
              className="text-luxe-text hover:text-luxury-gold transition-colors hidden sm:block"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="text-luxe-text hover:text-luxury-gold transition-colors hidden sm:block">
              <Search size={20} />
            </button>
            <div className="flex border border-luxury-gold/30 rounded-full overflow-hidden text-[10px]">
              <button 
                onClick={() => {if (i18n.language !== 'ar') toggleLanguage()}}
                className={cn("px-4 py-1 font-bold transition-colors", i18n.language === 'ar' ? "bg-luxury-gold text-black" : "hover:bg-luxury-gold/10 text-luxe-text")}
              >
                AR
              </button>
              <button 
                onClick={() => {if (i18n.language !== 'en') toggleLanguage()}}
                className={cn("px-4 py-1 font-bold transition-colors", i18n.language === 'en' ? "bg-luxury-gold text-black" : "hover:bg-luxury-gold/10 text-luxe-text")}
              >
                EN
              </button>
            </div>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="text-luxe-text hover:text-luxury-gold transition-colors relative"
              aria-label={t('nav.cart')}
            >
              <ShoppingBag size={20} />
              {items.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-luxury-gold text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {items.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 bg-luxe-bg/95 rounded-lg p-4 flex flex-col gap-4 border border-luxe-border border-t-0">
            <button 
              onClick={toggleTheme} 
              className="flex items-center gap-3 text-base font-medium text-luxe-text hover:text-luxury-gold transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-medium text-luxe-text hover:text-luxury-gold transition-colors block py-2 border-b border-luxe-border last:border-0"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
