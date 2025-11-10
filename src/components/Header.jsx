import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import BGImg from "../assets/BGImg.png";
import VFilmsLogo from "../assets/vfilms_logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const handleNavigation = (path, hash = '') => {
    setIsMenuOpen(false);
    
    if (path === '/' && isHomePage) {
      // On home page, scroll to section or top
      if (hash) {
        const hashId = hash.replace('#', '');
        const element = document.getElementById(hashId);
        if (element) {
          // Account for fixed header height
          const headerHeight = 80; // Approximate header height
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
          const offsetPosition = elementPosition - headerHeight;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        } else {
          // If element not found, try again after a short delay
          setTimeout(() => {
            const retryElement = document.getElementById(hashId);
            if (retryElement) {
              const elementPosition = retryElement.getBoundingClientRect().top + window.pageYOffset;
              const offsetPosition = elementPosition - headerHeight;
              window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
              });
            }
          }, 200);
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (path === '/') {
      // Navigate to home with hash
      if (hash) {
        const hashId = hash.replace('#', '');
        navigate('/');
        // Set hash and scroll after navigation
        setTimeout(() => {
          window.location.hash = hash;
          const element = document.getElementById(hashId);
          if (element) {
            const headerHeight = 80;
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - headerHeight;
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }, 300);
      } else {
        navigate('/');
      }
    } else {
      // Navigate to other pages
      navigate(path);
    }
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
    <header
      className="w-full fixed top-0 left-0 z-50 shadow-md flex items-center"
      style={{
        backgroundImage: `url(${BGImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Navbar container */}
      <div className="w-[90%] max-w-5xl mx-auto flex justify-between items-center py-4 px-2">
        {/* Logo - moved further left */}
        <Link to="/" onClick={handleLogoClick} style={{ marginLeft: "-30px" }}>
          <img src={VFilmsLogo} alt="V Films Logo" className="w-24 h-auto" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <button
            onClick={() => handleNavigation('/', '#services')}
            className="text-[#212121] hover:text-orange-red transition-colors font-normal text-base"
          >
            Services
          </button>
          <button
            onClick={() => handleNavigation('/', '#stories')}
            className="text-[#212121] hover:text-orange-red transition-colors font-normal text-base"
          >
            Their Stories
          </button>
          <button
            onClick={() => handleNavigation('/', '#our-story')}
            className="text-[#212121] hover:text-orange-red transition-colors font-normal text-base"
          >
            Our Story
          </button>
          <button
            onClick={handleLogoClick}
            className="text-[#212121] hover:text-orange-red transition-colors font-normal text-base"
          >
            Varnan
          </button>
          <button
            onClick={() => handleNavigation('/', '#contact')}
            className="bg-orange-red text-white px-5 py-2.5 rounded-lg flex items-center space-x-2 hover:bg-opacity-90 transition-colors font-normal text-base"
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
          className="lg:hidden text-[#212121] focus:outline-none"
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
            onClick={() => handleNavigation('/', '#services')}
            className="block w-full text-left text-[#212121] hover:text-orange-red"
          >
            Services
          </button>
          <button
            onClick={() => handleNavigation('/', '#stories')}
            className="block w-full text-left text-[#212121] hover:text-orange-red"
          >
            Their Stories
          </button>
          <button
            onClick={() => handleNavigation('/', '#our-story')}
            className="block w-full text-left text-[#212121] hover:text-orange-red"
          >
            Our Story
          </button>
          <button
            onClick={handleLogoClick}
            className="block w-full text-left text-[#212121] hover:text-orange-red"
          >
            Varnan
          </button>
          <button
            onClick={() => handleNavigation('/', '#contact')}
            className="bg-orange-red text-white px-4 py-2 rounded-lg w-full text-left flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>Let's Talk</span>
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
