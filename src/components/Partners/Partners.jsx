import React, { useEffect, useRef } from 'react';
import './Partners.css';
import {
  partnerLogo1,
  partnerLogo2,
  partnerLogo3,
  partnerLogo4,
  partnerLogo5
} from '../../assets';

const Partners = () => {
  const sectionRef = useRef(null);
  const logosRef = useRef([]);

  const partnersData = [
    {
      id: 1,
      name: 'DentalCare Pro',
      logo: partnerLogo1
    },
    {
      id: 2,
      name: 'SmileBright',
      logo: partnerLogo2
    },
    {
      id: 3,
      name: 'PerfectTeeth Co.',
      logo: partnerLogo3
    },
    {
      id: 4,
      name: 'OralHealth Labs',
      logo: partnerLogo4
    },
    {
      id: 5,
      name: 'DentTech Solutions',
      logo: partnerLogo5
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate-in');
            }, index * 100);
          }
        });
      },
      { 
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    logosRef.current.forEach(logo => {
      if (logo) observer.observe(logo);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="partners-section" ref={sectionRef}>
      <div className="partners-container">
        <div className="partners-header">
          <h2 className="partners-title">Our Partners</h2>
          <p className="partners-description">
            We collaborate with industry-leading dental brands to provide you 
            with the highest quality care and materials for your dental health.
          </p>
        </div>
        <div className="partners-logos">
          {partnersData.map((partner, index) => (
            <div 
              key={partner.id}
              className="partner-logo-container"
              ref={el => logosRef.current[index] = el}
            >
              <div className="logo-wrapper">
                <img 
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="partner-logo"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Partners;