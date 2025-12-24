import React, { useEffect, useRef } from 'react';
import './Doctors.css';
import { doctorImg, avatar1, avatar2, avatar3, avatar4 } from '../../assets';

const EmpowerDoctors = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const badgeRef = useRef(null);
  const avatarsRef = useRef(null);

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
    if (avatarsRef.current) observer.observe(avatarsRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="empower-doctors-section" ref={sectionRef}>
      <div className="empower-doctors-container">
        <div className="empower-text-column" ref={textRef}>
          <div className="empower-label">
            <span className="empower-accent-line"></span>
            <span className="empower-label-text">Book Appointment</span>
          </div>
          <h2 className="empower-heading">
            Empowering Doctors<br />Like You
          </h2>

          <p className="empower-description">
            Join thousands of medical professionals who trust our platform 
            to streamline their practice and provide exceptional care to patients 
            with cutting-edge technology and comprehensive support.
          </p>

          <button className="empower-cta-button">
            Contact Us
            <svg className="empower-button-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4.16667 10H15.8333M15.8333 10L10 4.16667M15.8333 10L10 15.8333" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
        </div>
        <div className="empower-image-column" ref={imageRef}>
          <div className="empower-image-wrapper">
            <div className="empower-decorative-shape"></div>
            <div className="empower-main-image-container">
              <img 
                src={doctorImg}
                alt="Group of medical professionals collaborating"
                className="empower-main-image"
              />
            </div>
            <div className="empower-icon-badge" ref={badgeRef}>
              <div className="badge-icon-circle">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13M16 3.13C16.8604 3.3503 17.623 3.8507 18.1676 4.55231C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z" 
                    stroke="#0EA5E9" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="badge-text">Team Ready</span>
            </div>

            <div className="empower-avatars-card" ref={avatarsRef}>
              <div className="avatars-header">
                <span className="avatars-title">Join Our Network</span>
              </div>
              <div className="avatars-group">
                <div 
                  className="avatar-circle"
                  style={{ backgroundImage: `url(${avatar1})` }}
                />
                <div 
                  className="avatar-circle"
                  style={{ backgroundImage: `url(${avatar2})` }}
                />
                <div 
                  className="avatar-circle"
                  style={{ backgroundImage: `url(${avatar3})` }}
                />
                <div 
                  className="avatar-circle"
                  style={{ backgroundImage: `url(${avatar4})` }}
                />
              </div>
              <div className="avatars-footer">
                <span className="avatars-count">1000+ Doctors</span>
              </div>
            </div>
            
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default EmpowerDoctors;