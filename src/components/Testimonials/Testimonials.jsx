import React, { useState, useEffect, useRef } from 'react';
import './Testimonials.css';
import{
    image
}from '../../assets';

const testimonialsData = [
  {
    id: 1,
    name: 'Dr. Sarah-M',
    role: 'Dental Surgeon',
    rating: 5,
    comment: 'Exceptional care and attention to detail. My patients always leave with brighter smiles.',
    image: image
  },
  {
    id: 2,
    name: 'Mohammed ',
    role: 'Orthodontics Patient',
    rating: 5,
    comment: 'Everything was explained clearly. Staff is friendly and professional. Highly recommended!',
    image: image
  },
  {
    id: 3,
    name: 'Laila-N',
    role: 'General Dentistry',
    rating: 5,
    comment: 'The team made me feel comfortable. Results exceeded my expectations. Life-changing care.',
    image: image
  },
  {
    id: 4,
    name: 'Ayoub-KL',
    role: 'Sleep Apnea Patient',
    rating: 5,
    comment: 'Treatment changed my life. I finally get restful sleep and have more energy daily.',
    image: image
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => 
        prev === testimonialsData.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const nextSlide = () => {
    setCurrentIndex(prev => 
      prev === testimonialsData.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex(prev => 
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section className="testimonials-section" ref={sectionRef}>
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h2 className="testimonials-title">What Our Client Say About Us</h2>
        </div>
        <div className="testimonial-card-wrapper" ref={cardRef}>
          <div className="testimonial-card">
            <div className="client-image-container">
              <img 
                src={currentTestimonial.image}
                alt={currentTestimonial.name}
                className="client-image"
              />
            </div>

            <div className="testimonial-content">

              <div className="client-info">
                <h3 className="client-name">{currentTestimonial.name}</h3>
                <p className="client-role">{currentTestimonial.role}</p>
              </div>

              <div className="star-rating">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="star" width="16" height="16" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="rating">5.0</span>
              </div>

              <p className="testimonial-text">"{currentTestimonial.comment}"</p>

              <div className="slider-dots">
                {testimonialsData.map((_, i) => (
                  <button
                    key={i}
                    className={`dot ${i === currentIndex ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(i)}
                  />
                ))}
              </div>

            </div>
            <button className="nav-btn prev-btn" onClick={prevSlide}>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </button>
            <button className="nav-btn next-btn" onClick={nextSlide}>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;