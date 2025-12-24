import React, { useEffect, useRef } from 'react';
import './Stats.css';

const Stats = () => {
  const cardsRef = useRef([]);

  const statsData = [
    {
      id: 1,
      number: "2000+",
      label: "Team Members",
      color: "blue",
      delay: 0.1
    },
    {
      id: 2,
      number: "1700+",
      label: "Supported Offices",
      color: "green",
      delay: 0.2
    },
    {
      id: 3,
      number: "1280+",
      label: "Supported Doctors",
      color: "purple",
      delay: 0.3
    }
  ];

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
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section">
      <div className="stats-wrapper">
        <div className="stats-container">
          <div className="stats-grid">
            {statsData.map((stat, index) => (
              <div 
                key={stat.id}
                ref={(el) => cardsRef.current[index] = el}
                className={`stat-card stat-card-${stat.color}`}
                style={{ 
                  animationDelay: `${stat.delay}s`,
                  transitionDelay: `${stat.delay}s`
                }}
              >
                <div className="stat-number">
                  {stat.number}
                </div>

                <div className="stat-label">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Stats;