import React from 'react';
import './Hero.css';
import { heroimg } from '../../assets';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-text">

          <div className="hero-label">
            <span className="accent-line"></span>
            <span className="label-text">Hey are you Dantic</span>
          </div>

          <h1 className="hero-headline">
            Does Doctor-led Make a Difference?
          </h1>

          <p className="hero-description">
            At CliniSmile, our doctor-led approach ensures every patient receives 
            personalized care with the latest dental technology. Our team of board-certified 
            dentists combines expertise with compassion for exceptional results.
          </p>

          <div className="hero-cta">
            <button className="read-more-btn">
              Read More
              <span className="plus-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1V15M1 8H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </span>
            </button>
          </div>
          
        </div>

        <div className="hero-image-area">
          <div className="decorative-arch"></div>

          <div className="image-container">
            <img 
              src={heroimg} 
              alt="Dentist treating a smiling patient at CliniSmile" 
              className="hero-main-image"
            />
          </div>
          <div className="floating-badge badge-1">
            <div className="badge-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#0ea5e9"/>
              </svg>
            </div>
            <span className="badge-text">Since 1995</span>
          </div>
          <div className="floating-badge badge-2">
            <div className="badge-content">
              <span className="badge-text">It all starts with a smile</span>
              <span className="smile-emoji">😊</span>
            </div>
          </div>
          
        </div>
        
      </div>
    </section>
  );
};

export default Hero;