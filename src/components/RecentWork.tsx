'use client';

import { useEffect, useRef } from 'react';

export default function RecentWork() {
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

  const works = [
    {
      number: '01',
      title: 'Working Paper: Digital Twins for Precision Medicine',
      doi: 'https://doi.org/10.5281/zenodo.17964353',
      doiText: 'doi: 10.5281/zenodo.17964353'
    },
    {
      number: '02',
      title: 'Report: Distributed Organisations for Collaborative Research',
      doi: 'https://doi.org/10.5281/zenodo.2605256',
      doiText: 'doi: 10.5281/zenodo.2605256'
    },
    {
      number: '03',
      title: 'Open Access Book: Digital Twins in Medicine',
      description: 'Funding and publication in the prestigious Health Informatics Book Series at SpringerNature for late 2026',
      link: 'https://link.springer.com/series/1114',
      linkText: 'View Series'
    }
  ];

  return (
    <section id="recent-work" className="section recent-work-section">
      <h2 className="section-title">Recent Work</h2>
      
      <div className="recent-work-grid">
        {works.map((work, index) => (
          <article
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="work-card"
          >
            <div className="work-number">{work.number}</div>
            <h3>{work.title}</h3>
            {work.description && <p>{work.description}</p>}
            {work.doi && (
              <p>
                <a href={work.doi} target="_blank" rel="noopener noreferrer">
                  {work.doiText}
                </a>
              </p>
            )}
            {work.link && (
              <p>
                <a href={work.link} target="_blank" rel="noopener noreferrer">
                  {work.linkText}
                </a>
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
