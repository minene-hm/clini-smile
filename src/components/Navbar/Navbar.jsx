import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { logo } from '../../assets';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 1, label: 'Home', href: '#' },
    { id: 2, label: 'About Us', href: '#' },
    { id: 3, label: 'Products', href: '#' },
    { id: 4, label: 'Services', href: '#' },
    { id: 5, label: 'Blog', href: '#' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-brand">
          <img 
            src={logo} 
            alt="CliniSmile Dental Clinic Logo" 
            className="navbar-logo"
          />
          <span className="navbar-title">Clinismile</span>
        </div>

        <div className="navbar-menu">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={link.href} 
              className="nav-item"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="navbar-cta">
          <button className="contact-btn">
            Contact Us
          </button>
        </div>

        <button 
          className="mobile-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </button>
      </div>

      <div className={`mobile-dropdown ${isMenuOpen ? 'active' : ''}`}>
        <div className="mobile-links">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={link.href} 
              className="mobile-item"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="mobile-actions">
          <button className="mobile-contact-btn">
            Contact Us
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;