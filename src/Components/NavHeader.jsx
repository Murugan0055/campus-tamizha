import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import campusLogo from "../assets/campus-tamila_colour.svg";
import '../assets/css/navHeader.css';

const NavHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Colleges', path: '/colleges' },
    { name: 'Entrance Exams', path: '/exams' },
    { name: 'Scholarships', path: '/scholarships' },
  ];

  const isActive = (path) => {
    if (path.startsWith('/#')) return false; // Anchor links handled differently
    return location.pathname === path;
  };

  // Pages that should have a solid header background by default (no hero section)
  const isSolidPage = location.pathname === '/apply';

  return (
    <>
      <header className={`headerarea ${isScrolled || isSolidPage ? 'sticky' : ''}`}>
        {/* Desktop Menu */}
        <div className="container desktop__menu__wrapper">
          <div className="row align-items-center">
            {/* Logo */}
            <div className="col-lg-2">
              <Link to="/" className="headerarea__left">
                <img src={campusLogo} alt="Campus Thamizha" className="campus-logo" />
              </Link>
            </div>

            {/* Navigation */}
            <div className="col-lg-8">
              <div className="headerarea__main__menu">
                <nav>
                  <ul>
                    {menuItems.map((item) => (
                      <li key={item.name}>
                        {item.path.startsWith('/#') ? (
                          <a href={item.path}>{item.name}</a>
                        ) : (
                          <Link 
                            to={item.path} 
                            className={isActive(item.path) ? 'active' : ''}
                          >
                            {item.name}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>

            {/* CTA */}
            <div className="col-lg-2 text-end">
              <div className="headerarea__button">
                <Link to="/apply">Get Started</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Bar */}
        <div className="container mob_menu_wrapper">
          <div className="d-flex align-items-center justify-content-between">
            <Link to="/" className="headerarea__left">
              <img src={campusLogo} alt="Campus Thamizha" className="campus-logo" />
            </Link>
            <button 
              className="mobile-aside-button"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              className="mobile-menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              className="mobile-menu-sidebar"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="mobile-menu-header">
                <img src={campusLogo} alt="Logo" className="campus-logo" />
                <button 
                  className="mobile-menu-close"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>

              <nav className="mobile-menu-nav">
                <div className="mobile-menu-items">
                  {menuItems.map((item) => (
                    item.path.startsWith('/#') ? (
                      <a 
                        key={item.name}
                        href={item.path} 
                        className="mobile-menu-link"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Link 
                        key={item.name}
                        to={item.path} 
                        className={`mobile-menu-link ${isActive(item.path) ? 'active' : ''}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    )
                  ))}
                </div>
              </nav>

              <div className="mobile-menu-button-wrapper">
                <Link 
                  to="/apply" 
                  className="mobile-menu-button"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavHeader;
