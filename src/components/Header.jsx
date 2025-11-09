import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const handleNavigation = (hash = '') => {
    if (isHomePage) {
      // On home page, scroll to section
      if (hash) {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      // On other pages, navigate to home with hash
      navigate(`/${hash}`);
    }
    setIsMenuOpen(false);
  };

  const handleLogoClick = () => {
    if (isHomePage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-peach/95 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo - Clickable to go to home */}
          <button 
            onClick={handleLogoClick}
            className="flex items-center hover:opacity-80 transition-opacity cursor-pointer"
          >
            <span className="text-orange-red text-3xl md:text-4xl font-bold">✓</span>
            <span className="text-gray-800 text-xl md:text-2xl font-bold ml-1">Films</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <button 
              onClick={() => handleNavigation('#services')}
              className="text-gray-800 hover:text-orange-red transition-colors"
            >
              Services
            </button>
            <button 
              onClick={() => handleNavigation('#stories')}
              className="text-gray-800 hover:text-orange-red transition-colors"
            >
              Their Stories
            </button>
            <button 
              onClick={() => handleNavigation('#our-story')}
              className="text-gray-800 hover:text-orange-red transition-colors"
            >
              Our Story
            </button>
            <button 
              onClick={handleLogoClick}
              className="text-gray-800 hover:text-orange-red transition-colors"
            >
              Varnan
            </button>
            <button 
              onClick={() => handleNavigation('#contact')}
              className="bg-orange-red text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-opacity-90 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Let's Talk</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-gray-800 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 space-y-3">
            <button 
              onClick={() => handleNavigation('#services')}
              className="block w-full text-left text-gray-800 hover:text-orange-red"
            >
              Services
            </button>
            <button 
              onClick={() => handleNavigation('#stories')}
              className="block w-full text-left text-gray-800 hover:text-orange-red"
            >
              Their Stories
            </button>
            <button 
              onClick={() => handleNavigation('#our-story')}
              className="block w-full text-left text-gray-800 hover:text-orange-red"
            >
              Our Story
            </button>
            <button 
              onClick={handleLogoClick}
              className="block w-full text-left text-gray-800 hover:text-orange-red"
            >
              Varnan
            </button>
            <button 
              onClick={() => handleNavigation('#contact')}
              className="bg-orange-red text-white px-4 py-2 rounded-lg w-full text-left flex items-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Let's Talk</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
