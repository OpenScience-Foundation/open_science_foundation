'use client';

export default function Footer() {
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
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <svg width="96" height="30" viewBox="0 0 96 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_123_808_footer)">
              <path d="M15.9825 29.86C6.07887 29.86 0.213211 24.1441 0.213211 15.36C0.213211 6.57594 6.07887 0.860001 15.9825 0.860001C26.1411 0.860001 31.9218 6.57594 31.9218 15.36C31.9218 24.1441 26.1411 29.86 15.9825 29.86ZM15.9825 22.2948C21.7631 22.2948 23.4208 20.9499 23.4208 15.36C23.4208 9.77014 21.7631 8.42522 15.9825 8.42522C10.2018 8.42522 8.71417 9.77014 8.71417 15.36C8.71417 20.9499 10.2018 22.2948 15.9825 22.2948Z" fill="currentColor"/>
              <path d="M47.8667 29.86C39.1532 29.86 33.8401 26.7919 33.8401 19.647V19.3948H41.831V20.2774C41.831 22.1687 42.5111 22.673 47.8667 22.673C52.7123 22.673 53.2223 22.2948 53.2223 21.0339C53.2223 20.0252 52.6698 19.6049 50.332 19.3107L41.406 18.1339C36.0929 17.4194 33.4151 14.6035 33.4151 10.0643C33.4151 5.56725 36.943 0.860001 47.2291 0.860001C56.2827 0.860001 60.6181 4.7687 60.6181 11.073V11.3252H52.6272V10.6948C52.6272 8.67739 51.7346 8.00493 46.379 8.00493C42.2986 8.00493 41.406 8.5513 41.406 9.77014C41.406 10.6528 41.916 11.073 43.4462 11.2832L52.3722 12.5861C59.343 13.5948 61.2132 17.1252 61.2132 20.7397C61.2132 25.573 57.4728 29.86 47.8667 29.86Z" fill="currentColor"/>
              <path d="M96 30H88V22H96V30ZM88.2129 8.1748H71.0596V13.5029H87.5869V20.7754H71.0596V29.8604H63.2129V0.860352H88.2129V8.1748Z" fill="currentColor"/>
            </g>
            <defs>
              <clipPath id="clip0_123_808_footer">
                <rect width="96" height="30" fill="white"/>
              </clipPath>
            </defs>
          </svg>
        </div>
        
        <p className="footer-tagline">
          Advancing science through openness. Building the foundations of open, reproducible, 
          and accessible science.
        </p>
        
        <div className="footer-links">
          <a href="#values" onClick={(e) => handleAnchorClick(e, '#values')}>Values</a>
          <a href="#projects" onClick={(e) => handleAnchorClick(e, '#projects')}>Projects</a>
          <a href="#funding" onClick={(e) => handleAnchorClick(e, '#funding')}>Funding</a>
          <a href="#recent-work" onClick={(e) => handleAnchorClick(e, '#recent-work')}>Recent Work</a>
          <a href="#team" onClick={(e) => handleAnchorClick(e, '#team')}>Team</a>
          <a href="#contact" onClick={(e) => handleAnchorClick(e, '#contact')}>Contact</a>
        </div>
        
        <div className="footer-legal">
          <a href="#legal">Legal Notice</a>
          <a href="#privacy">Privacy Policy</a>
        </div>
        
        <p className="copyright">© 2026 Open Science Foundation. All rights reserved.</p>
      </div>
    </footer>
  );
}
