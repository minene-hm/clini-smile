import React, { useEffect, useRef } from 'react';
import './Services.css';
import {
  service1,
  service2,
  service3,
  service4,
  service5,
  service6
} from '../../assets';

const servicesData = [
  {
    id: 1,
    title: 'Root Canal',
    image: service1
  },
  {
    id: 2,
    title: 'Sleep Apnea',
    image: service2
  },
  {
    id: 3,
    title: 'Cosmetic Dentistry',
    image: service3
  },
  {
    id: 4,
    title: 'Teeth Whitening',
    image: service4
  },
  {
    id: 5,
    title: 'Gum Treatment',
    image: service5
  },
  {
    id: 6,
    title: 'Restorations',
    image: service6
  }
];

const Services = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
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

    cardsRef.current.forEach(card => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="services-section" ref={sectionRef} id="services">
      <div className="services-container">
        <div className="services-title-wrapper">
          <h2 className="services-section-title">Explore Our Services</h2>
          <div className="services-title-underline"></div>
        </div>
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div 
              key={service.id}
              className="service-card"
              ref={el => cardsRef.current[index] = el}
            >
              <div className="service-image-container">
                <img 
                  src={service.image}
                  alt={service.title}
                  className="service-card-image"
                  loading="lazy"
                />
              </div>
              <h3 className="service-title">{service.title}</h3>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;