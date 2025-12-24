import React from 'react';
import './Footer.css';
import { logo } from '../../assets';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-logo">
            <img src={logo} alt="Company Logo" className="logo-image" />
            <div className="logo-text">
              <h2 className="company-name">CliniSmile</h2>
              <p className="company-tagline">Quality Dental Services</p>
            </div>
          </div>
        </div>
        <div className="footer-content">
          <div className="footer-column">
            <h3 className="column-title">About Us</h3>
            <p className="about-description">
              We provide exceptional dental care with a focus on patient comfort 
              and cutting-edge technology. Our team of experts is dedicated to 
              helping you achieve and maintain optimal oral health.
            </p>
            <div className="contact-info">
              <svg className="phone-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
              <span className="phone-number">025283014</span>
            </div>
          </div>
          <div className="footer-column">
            <h3 className="column-title">Service</h3>
            <ul className="footer-links">
              <li><a href="/contact" className="footer-link">Contact Us</a></li>
              <li><a href="/press" className="footer-link">Press</a></li>
              <li><a href="/careers" className="footer-link">Work with us</a></li>
              <li><a href="/terms" className="footer-link">Terms and Conditions</a></li>
              <li><a href="/privacy" className="footer-link">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3 className="column-title">Support</h3>
            <ul className="footer-links">
              <li><a href="/help" className="footer-link">Help Center</a></li>
              <li><a href="/faq" className="footer-link">FAQ</a></li>
              <li><a href="/contact-support" className="footer-link">Contact Us</a></li>
              <li><a href="/forum" className="footer-link">Forum</a></li>
              <li><a href="/support" className="footer-link">Support Ticket</a></li>
            </ul>
          </div>

        </div>
        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} CliniSmile. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;