
import { useState } from 'react';
import React from "react";
import campusLogoWhite from "../assets/campus-tamila-white.svg";

const Footer = () => {

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Replace with your actual Google Apps Script URL
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwMCuKGh0Cej73xB-o8ITsbxOVxOgHFkW2Y0iKyS1Jdeic5B7xTmNQmP-gVsFYn4FoM/exec';
                      
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('email', email);

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
      });

      setMessage('✅ Thank you for subscribing!');
      setEmail('');


      setTimeout(() => setMessage(''), 5000);

    } catch (error) {
      console.error('Error:', error);
      setMessage('❌ Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      {/* Footer */}
      <div className="footerarea">
        <div className="container">
          {/* Newsletter */}
          <div className="footerarea__newsletter__wraper">
            <div className="row">
              <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-12">
                <div className="footerarea__text">
                  <h3>
                    Need <span>Career Guidance</span>?
                  </h3>
                  <p>
                    Get expert college admission counseling and course guidance
                    from Campus Thamizha.
                  </p>
                </div>
              </div>

              <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-12">
                <div className="footerarea__newsletter">
                  <div className="footerarea__newsletter__input">
                    <form onSubmit={handleSubmit}>
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                      />
                      <div className="footerarea__newsletter__button">
                        <button
                          type="submit"
                          className="subscribe__btn"
                          disabled={loading}
                        >
                          {loading ? 'Sending...' : 'Get Updates'}
                        </button>
                      </div>
                    </form>
                    {message && (
                      <p style={{
                        marginTop: '10px',
                        color: message.includes('✅') ? 'green' : 'red',
                        fontSize: '14px'
                      }}>
                        {message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Content */}
          <div className="footerarea__wrapper footerarea__wrapper__2">
            <div className="row">
              {/* About */}
              <div className="col-xl-4 col-lg-4 col-md-6 col-sm-12">
                <div className="footerarea__inner footerarea__about__us">
                  <div className="footerarea__heading">
                    <h3>About Campus Thamizha</h3>
                  </div>
                  <div className="footerarea__content">
                    <p>
                      Campus Thamizha helps students find the right colleges,
                      courses, and scholarships across Tamil Nadu with trusted
                      admission guidance.
                    </p>
                  </div>

                  <div className="foter__bottom__text">
                    <div className="footer__bottom__iconn">
                      <i className="fa-regular fa-clock"></i>
                    </div>
                    <div className="footer__bottom__content">
                      <h6>Support Hours</h6>
                      <span>Mon – Sat (9:00 AM – 6:00 PM)</span>
                      <span>Sunday – Closed</span>
                    </div>
                  </div>

                  {/* Social Icons */}
                  <div className="footerarea__icon footerarea__icon__2">
                    <ul>
                      <li>
                        <a href="https://www.facebook.com/agamathikalvi/" target="_blank" rel="noopener noreferrer">
                          <i className="fa-brands fa-facebook-f"></i>
                        </a>
                      </li>
                      <li>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                          <i className="fa-brands fa-x-twitter"></i>
                        </a>
                      </li>
                      <li>
                        <a href="https://www.instagram.com/agamathi_educationals?igsh=MTliamkyYmx1eThvZA==" target="_blank" rel="noopener noreferrer">
                          <i className="fa-brands fa-instagram"></i>
                        </a>
                      </li>
                      <li>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                          <i className="fa-brands fa-linkedin-in"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="col-xl-2 col-lg-2 col-md-6 col-sm-6">
                <div className="footerarea__inner">
                  <div className="footerarea__heading">
                    <h3>Quick Links</h3>
                  </div>
                  <div className="footerarea__list">
                    <ul>
                      <li><a href="#about">About</a></li>
                      <li><a href="#testimonials">Success Stories</a></li>
                      <li><a href="#why">Why Choose Us</a></li>
                      <li><a href="#tn">Explore Colleges</a></li>
                      <li><a href="#faq">Need Help?</a></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Our Services */}
              <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
                <div className="footerarea__inner">
                  <div className="footerarea__heading">
                    <h3>Our Services</h3>
                  </div>
                  <div className="footerarea__list">
                    <ul>
                      <li><a href="#">College Search</a></li>
                      <li><a href="#">Career Counseling</a></li>
                      <li><a href="#">Online Admission</a></li>
                      <li><a href="#">Scholarship Support</a></li>
                      <li><a href="#">Application Tracking</a></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Student Resources */}
              <div className="col-xl-3 col-lg-3 col-md-6 col-sm-12">
                <div className="footerarea__inner">
                  <div className="footerarea__heading">
                    <h3>Student Resources</h3>
                  </div>
                  <div className="footerarea__right__list">
                    <ul>
                      <li>
                        <a href="/">
                          <div className="footerarea__right__content">
                            <span>Explore</span>
                            <h6>Top Colleges in Tamil Nadu</h6>
                          </div>
                        </a>
                      </li>

                      <li>
                        <a href="/apply">
                          <div className="footerarea__right__content">
                            <span>Apply</span>
                            <h6>Online Admission & Application</h6>
                          </div>
                        </a>
                      </li>

                      <li>
                        <a href="/">
                          <div className="footerarea__right__content">
                            <span>Support</span>
                            <h6>Scholarships & Financial Assistance</h6>
                          </div>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="footerarea__copyright__wrapper footerarea__copyright__wrapper__2">
            <div className="row align-items-center">
              <div className="col-xl-3 col-lg-3 col-md-12">
                <div className="copyright__logo">
                  <a href="/" className="footer-logo-wrap">
                    <img
                      src={campusLogoWhite}
                      alt="Campus Thamizha Logo"
                      className="footer-logo"
                      loading="lazy"
                    />
                  </a>
                </div>

              </div>

              <div className="col-xl-6 col-lg-6 col-md-12">
                <div className="footerarea__copyright__content footerarea__copyright__content__2">
                  <p>
                    © {new Date().getFullYear()} <span>Campus Thamizha</span>. All Rights Reserved.
                  </p>
                </div>
              </div>

              <div className="col-xl-3 col-lg-3 col-md-12">
                <div className="footerarea__designed">
                  <p>
                    Designed by <a href="https://troudz.com" target="_blank" rel="noopener noreferrer">TROUDZ AI LABS</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Footer;
