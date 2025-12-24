import React, { useEffect, useRef } from 'react';
import './AppointmentCTA.css';
import { doctorImage} from '../../assets';


const placeholderAvatars = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Patient1&backgroundColor=0ea5e9",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Patient2&backgroundColor=10b981",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Patient3&backgroundColor=8b5cf6"
];

const AppointmentCTA = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { 
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (imageRef.current) observer.observe(imageRef.current);
    if (textRef.current) observer.observe(textRef.current);
    if (badgeRef.current) observer.observe(badgeRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="appointment-cta" ref={sectionRef}>
      <div className="cta-wrapper">
        <div className="cta-container">
          <div className="cta-image-column" ref={imageRef}>
            <div className="image-wrapper">
              <div className="decorative-shape shape-1"></div>
              <div className="decorative-shape shape-2"></div>
              <div className="decorative-shape shape-3"> </div>
              <div className="doctor-image-container">
                <img 
                  src={doctorImage || "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"}
                  alt="Doctor holding medical clipboard"
                  className="doctor-image"
                />
              </div>

              <div className="happy-customers-badge" ref={badgeRef}>
                <div className="avatar-group">
                  {placeholderAvatars.map((avatar, index) => (
                    <div 
                      key={index} 
                      className="avatar" 
                      style={{ 
                        backgroundImage: `url(${avatar})`,
                        zIndex: 4 - index,
                        left: `${index * 20}px`
                      }}
                    />
                  ))}
                </div>
                <div className="badge-text">
                  <span className="badge-number">100+</span>
                  <span className="badge-label">Happy Customers</span>
                </div>
              </div>
              
            </div>
          </div>
          <div className="cta-text-column" ref={textRef}>
            <div className="cta-label">
              <span className="accent-line"></span>
              <span className="label-text">Book Appointment</span>
            </div>
            <h2 className="cta-heading">
              Book an Appointment Today
            </h2>
            <p className="cta-description">
              Experience personalized dental care with our expert team. 
              Schedule your visit online in minutes and take the first step 
              toward a healthier, brighter smile.
            </p>

            <button className="cta-button">
              Book Appointment
              <svg className="button-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4.16667 10H15.8333M15.8333 10L10 4.16667M15.8333 10L10 15.8333" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div className="additional-info">
              <div className="info-item">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="9" stroke="#89CFF0" strokeWidth="2"/>
                  <path d="M8.5 10L10.5 12L13.5 8" stroke="#89CFF0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>24/7 Online Booking</span>
              </div>
              <div className="info-item">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="9" stroke="#B0E6E0" strokeWidth="2"/>
                  <path d="M10 6V10L13 12" stroke="#B0E6E0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Same-Day Appointments</span>
              </div>
            </div>
            
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default AppointmentCTA;