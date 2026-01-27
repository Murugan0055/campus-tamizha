import React, { useState, useEffect } from 'react';
import campusLogo from "../assets/campus-tamila_colour.svg";


const NavHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero'); // Default to 'hero' (Home)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Detect which section is in view
      const sections = ['hero', 'about', 'testimonials', 'why', 'tn', 'faq'];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    // Set initial active section on mount
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (section) => activeSection === section;

  const handleMenuClick = (e, section) => {
    e.preventDefault();
    setActiveSection(section);

    if (window.location.pathname !== '/') {
    window.location.href = `/#${section}`;
    return;
   }

    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleMobileMenuClick = (e, section) => {

    e.preventDefault();
    setActiveSection(section);
    setIsMobileMenuOpen(false);

      if (window.location.pathname !== '/') {
    window.location.href = `/#${section}`;
    return;
  }

    // Smooth scroll to section
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header>
        <div className={`headerarea headerarea__2 header__sticky header__area ${isScrolled ? 'sticky' : ''}`}>
          <div className="container desktop__menu__wrapper px-5">
            <div className="row">
              <div style={{ flex: '0 0 auto', width: '16.666%' }}>
                <div className="headerarea__left">
                  <img
                    src={campusLogo}
                    alt="Campus Thamizha Logo"
                    className="campus-logo"
                    loading="lazy"
                  />
                </div>

              </div>

              <div style={{ flex: '0 0 auto', width: '58.333%' }}>
                <div className="headerarea__main__menu">
                  <nav>
                    <ul>
                      <li className="mega__menu position-static">
                        <a
                          className={`headerarea__has__dropdown ${isActive('hero') ? 'active' : ''}`}
                          href="/"
                          onClick={(e) => handleMenuClick(e, 'hero')}
                        >
                          Home
                        </a>
                      </li>
                      <li className="mega__menu position-static">
                        <a
                          className={`headerarea__has__dropdown ${isActive('about') ? 'active' : ''}`}
                          href="#about"
                          onClick={(e) => handleMenuClick(e, 'about')}
                        >
                          About
                        </a>
                      </li>
                      <li className="mega__menu position-static">
                        <a
                          className={`headerarea__has__dropdown ${isActive('testimonials') ? 'active' : ''}`}
                          href="#testimonials"
                          onClick={(e) => handleMenuClick(e, 'testimonials')}
                        >
                          Success Stories
                        </a>
                      </li>
                      <li>
                        <a
                          className={`headerarea__has__dropdown ${isActive('why') ? 'active' : ''}`}
                          href="#why"
                          onClick={(e) => handleMenuClick(e, 'why')}
                        >
                          Why Choose Us
                        </a>
                      </li>
                      <li>
                        <a
                          className={`headerarea__has__dropdown ${isActive('tn') ? 'active' : ''}`}
                          href="#tn"
                          onClick={(e) => handleMenuClick(e, 'tn')}
                        >
                          Explore Colleges
                        </a>
                      </li>
                      <li>
                        <a
                          className={`headerarea__has__dropdown ${isActive('faq') ? 'active' : ''}`}
                          href="#faq"
                          onClick={(e) => handleMenuClick(e, 'faq')}
                        >
                          Need Help?
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>

              <div style={{ flex: '0 0 auto', width: '25%' }}>
                <div className="headerarea__right">
                  <div className="headerarea__button">
                    <a href="/apply">Get Started</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className="container-fluid mob_menu_wrapper">
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div style={{ flex: '0 0 auto', width: '50%' }}>
                <div className="headerarea__left">
                  <img
                    src={campusLogo}
                    alt="Campus Thamizha Logo"
                    className="campus-logo"
                    loading="lazy"
                  />
                </div>
              </div>
              <div style={{ flex: '0 0 auto', width: '50%' }}>
                <div className="header-right-wrap">
                  <div className="mobile-off-canvas">
                    <a
                      className="mobile-aside-button"
                      href="#menu"
                      onClick={(e) => {
                        e.preventDefault();
                        setIsMobileMenuOpen(!isMobileMenuOpen);
                      }}
                    >
                      <i className="fa-solid fa-bars"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Sidebar */}
      {isMobileMenuOpen && (
        <>
          {/* Overlay */}
          <div
            className="mobile-menu-overlay"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Sidebar Menu */}
          <div className="mobile-menu-sidebar">
            <div className="mobile-menu-header">
              <div className="headerarea__left">
                <img
                  src={campusLogo}
                  alt="Campus Thamizha Logo"
                  className="campus-logo"
                  loading="lazy"
                />
              </div>
              {/* Close Button */}
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="mobile-menu-close"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>

            {/* Menu Items */}
            <nav className="mobile-menu-nav">
              <div className="mobile-menu-items">
                <a
                  className={`mobile-menu-link ${isActive('hero') ? 'active' : ''}`}
                  href="/"
                  onClick={(e) => handleMobileMenuClick(e, 'hero')}
                >
                  Home
                </a>
                <a
                  className={`mobile-menu-link ${isActive('about') ? 'active' : ''}`}
                  href="#about"
                  onClick={(e) => handleMobileMenuClick(e, 'about')}
                >
                  About
                </a>
                <a
                  className={`mobile-menu-link ${isActive('testimonials') ? 'active' : ''}`}
                  href="#testimonials"
                  onClick={(e) => handleMobileMenuClick(e, 'testimonials')}
                >
                  Success Stories
                </a>
                <a
                  className={`mobile-menu-link ${isActive('why') ? 'active' : ''}`}
                  href="#why"
                  onClick={(e) => handleMobileMenuClick(e, 'why')}
                >
                  Why Choose Us
                </a>
                <a
                  className={`mobile-menu-link ${isActive('tn') ? 'active' : ''}`}
                  href="#tn"
                  onClick={(e) => handleMobileMenuClick(e, 'tn')}
                >
                  Explore Colleges
                </a>
                <a
                  className={`mobile-menu-link ${isActive('faq') ? 'active' : ''}`}
                  href="#faq"
                  onClick={(e) => handleMobileMenuClick(e, 'faq')}
                >
                  Need Help?
                </a>
              </div>
            </nav>

            {/* Get Started Button */}
            <div className="mobile-menu-button-wrapper">
              <a href="/apply" className="mobile-menu-button">
                Get Started
              </a>
            </div>
          </div>

        </>
      )}
    </>
  );
};

export default NavHeader;
