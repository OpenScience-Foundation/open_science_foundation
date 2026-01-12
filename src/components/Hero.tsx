'use client';

import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      
      if (heroContentRef.current && scrolled < window.innerHeight) {
        heroContentRef.current.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContentRef.current.style.opacity = String(1 - (scrolled / 700));
      }
      
      if (heroVideoRef.current && scrolled < window.innerHeight) {
        heroVideoRef.current.style.transform = `translate(-50%, -50%) scale(${1 + scrolled * 0.0002})`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="hero">
      <video 
        ref={heroVideoRef}
        className="hero-video" 
        autoPlay 
        muted 
        loop 
        playsInline
      >
        <source src="/Mein_Film_18.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay"></div>
      <div className="hero-content" ref={heroContentRef}>
        <div className="hero-logo-stack">
          <svg width="96" height="30" viewBox="0 0 96 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_123_808_hero)">
              <path d="M15.9825 29.86C6.07887 29.86 0.213211 24.1441 0.213211 15.36C0.213211 6.57594 6.07887 0.860001 15.9825 0.860001C26.1411 0.860001 31.9218 6.57594 31.9218 15.36C31.9218 24.1441 26.1411 29.86 15.9825 29.86ZM15.9825 22.2948C21.7631 22.2948 23.4208 20.9499 23.4208 15.36C23.4208 9.77014 21.7631 8.42522 15.9825 8.42522C10.2018 8.42522 8.71417 9.77014 8.71417 15.36C8.71417 20.9499 10.2018 22.2948 15.9825 22.2948Z" fill="currentColor"/>
              <path d="M47.8667 29.86C39.1532 29.86 33.8401 26.7919 33.8401 19.647V19.3948H41.831V20.2774C41.831 22.1687 42.5111 22.673 47.8667 22.673C52.7123 22.673 53.2223 22.2948 53.2223 21.0339C53.2223 20.0252 52.6698 19.6049 50.332 19.3107L41.406 18.1339C36.0929 17.4194 33.4151 14.6035 33.4151 10.0643C33.4151 5.56725 36.943 0.860001 47.2291 0.860001C56.2827 0.860001 60.6181 4.7687 60.6181 11.073V11.3252H52.6272V10.6948C52.6272 8.67739 51.7346 8.00493 46.379 8.00493C42.2986 8.00493 41.406 8.5513 41.406 9.77014C41.406 10.6528 41.916 11.073 43.4462 11.2832L52.3722 12.5861C59.343 13.5948 61.2132 17.1252 61.2132 20.7397C61.2132 25.573 57.4728 29.86 47.8667 29.86Z" fill="currentColor"/>
              <path d="M96 30H88V22H96V30ZM88.2129 8.1748H71.0596V13.5029H87.5869V20.7754H71.0596V29.8604H63.2129V0.860352H88.2129V8.1748Z" fill="currentColor"/>
            </g>
            <defs>
              <clipPath id="clip0_123_808_hero">
                <rect width="96" height="30" fill="white"/>
              </clipPath>
            </defs>
          </svg>
          <span className="hero-logo-text">Open Science Foundation</span>
        </div>
        
        <h1 className="hero-title">Advancing Science<br/>Through Openness</h1>
        
        <p className="hero-description">
          We believe scientific knowledge is a global commons. We strive for making scientific 
          research open, collaborative, and accessible to all. We are supporting open tools, 
          transparent workflows, and research practices that accelerate discovery for the public good.
        </p>
        
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary" onClick={(e) => handleAnchorClick(e, '#projects')}>
            Discover Open Science
          </a>
          <a href="#funding" className="btn btn-secondary" onClick={(e) => handleAnchorClick(e, '#funding')}>
            Turn Ideas Into Impact
          </a>
          <a href="#contact" className="btn btn-secondary" onClick={(e) => handleAnchorClick(e, '#contact')}>
            Build Open Science Together
          </a>
        </div>
      </div>
    </section>
  );
}
