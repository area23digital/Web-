
import React, { useState, useEffect } from 'react';
import { Language, Translation } from '../types';

interface NavbarProps {
  t: Translation['nav'];
  language: Language;
  onLanguageToggle: (lang: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ t, language, onLanguageToggle }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const menuLinks = [
    { href: "#how-we-work", label: t.howWeWork },
    { href: "#services", label: t.services },
    { href: "#results", label: t.results },
    { href: "#about", label: t.about },
    { href: "#pricing", label: t.pricing },
    { href: "#faq", label: t.faq },
    { href: "#contact", label: t.contact }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
      ? 'py-3 bg-black/80 backdrop-blur-md border-b border-primary/20 shadow-lg shadow-black/50' 
      : 'py-6 bg-transparent border-b border-white/0'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-2xl font-bold text-white tracking-tight cursor-pointer group"
        >
          Area 23 <span className="text-primary italic font-serif group-hover:brightness-110 transition-all">Digital</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {menuLinks.map((link) => (
            <a 
              key={link.href}
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative text-accent hover:text-primary transition-colors text-sm font-medium group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center space-x-6">
          {/* Language Toggle */}
          <div className="relative flex bg-white/5 border border-white/10 p-1 rounded-full overflow-hidden w-28 h-9 hover:border-primary/50 transition-all duration-300">
            <div 
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-primary rounded-full transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                language === 'es' ? 'translate-x-[calc(100%+4px)]' : 'translate-x-0'
              }`}
            ></div>
            <button
              onClick={() => onLanguageToggle('en')}
              className={`relative z-10 flex-1 text-xs font-bold transition-colors ${language === 'en' ? 'text-white' : 'text-accent hover:text-white'}`}
            >
              EN
            </button>
            <button
              onClick={() => onLanguageToggle('es')}
              className={`relative z-10 flex-1 text-xs font-bold transition-colors ${language === 'es' ? 'text-white' : 'text-accent hover:text-white'}`}
            >
              ES
            </button>
          </div>
          
          <a 
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="relative overflow-hidden bg-primary hover:bg-pinkHover text-white px-6 py-2 rounded-lg font-bold transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/40 group active:scale-95"
          >
            <span className="relative z-10">{t.cta}</span>
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button 
          className="lg:hidden text-white p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-0 pt-24 bg-black/95 backdrop-blur-xl z-40 p-6 flex flex-col space-y-4 overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300">
          {menuLinks.map((link) => (
            <a 
              key={link.href}
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-xl font-bold border-b border-white/5 pb-3 text-white hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          
          <div className="pt-4 flex flex-col space-y-6">
             <div className="relative flex bg-white/5 border border-white/10 p-1 rounded-full w-full h-12">
              <div 
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-primary rounded-full transition-transform duration-300 ${
                  language === 'es' ? 'translate-x-[calc(100%+4px)]' : 'translate-x-0'
                }`}
              ></div>
              <button
                onClick={() => onLanguageToggle('en')}
                className={`relative z-10 flex-1 text-sm font-bold ${language === 'en' ? 'text-white' : 'text-accent'}`}
              >
                English
              </button>
              <button
                onClick={() => onLanguageToggle('es')}
                className={`relative z-10 flex-1 text-sm font-bold ${language === 'es' ? 'text-white' : 'text-accent'}`}
              >
                Español
              </button>
            </div>
            <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="bg-primary w-full py-4 rounded-xl font-bold text-center text-xl shadow-lg shadow-primary/20 text-white active:scale-95 transition-transform"
            >
              {t.cta}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
