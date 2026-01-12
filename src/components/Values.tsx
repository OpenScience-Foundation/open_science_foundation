'use client';

import { useEffect, useRef } from 'react';

export default function Values() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    cardsRef.current.forEach((card) => {
      if (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease-out';
        observer.observe(card);
      }
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  const values = [
    {
      icon: '🔓',
      title: 'Openness',
      description: 'Making knowledge accessible to all'
    },
    {
      icon: '🔍',
      title: 'Transparency',
      description: 'Sharing methods and processes openly'
    },
    {
      icon: '🔄',
      title: 'Reproducibility',
      description: 'Enabling others to verify and build upon findings'
    },
    {
      icon: '🤝',
      title: 'Collaboration',
      description: 'Breaking down silos between disciplines and borders'
    }
  ];

  return (
    <section id="values" className="section values-section">
      <h2 className="section-title">What We Stand For</h2>
      
      <div className="values-grid">
        {values.map((value, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="value-card"
          >
            <div className="value-icon">{value.icon}</div>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
