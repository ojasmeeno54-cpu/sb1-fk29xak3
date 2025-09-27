import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className={`text-2xl font-bold transition-colors duration-300 ${
            isScrolled ? 'text-slate-800' : 'text-white'
          }`}>
            Amarina Search Partners
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('about')}
              className={`nav-link transition-colors duration-200 ${
                isScrolled ? 'text-slate-700' : 'text-white'
              }`}
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className={`nav-link transition-colors duration-200 ${
                isScrolled ? 'text-slate-700' : 'text-white'
              }`}
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('team')}
              className={`nav-link transition-colors duration-200 ${
                isScrolled ? 'text-slate-700' : 'text-white'
              }`}
            >
              Team
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className={`nav-link transition-colors duration-200 ${
                isScrolled ? 'text-slate-700' : 'text-white'
              }`}
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`hamburger md:hidden p-2 ${
              isScrolled ? 'text-slate-700' : 'text-white'
            } ${isMenuOpen ? 'open' : ''}`}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-white rounded-lg shadow-lg p-4 animate-fade-in-up">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('about')}
                className="text-slate-700 hover:text-blue-600 transition-colors duration-200 text-left link-hover"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-slate-700 hover:text-blue-600 transition-colors duration-200 text-left link-hover"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('team')}
                className="text-slate-700 hover:text-blue-600 transition-colors duration-200 text-left link-hover"
              >
                Team
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-slate-700 hover:text-blue-600 transition-colors duration-200 text-left link-hover"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;