'use client';

export default function Contact() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const submitButton = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // If using Formspree, it will handle the submission
    // This is just for additional client-side feedback
    setTimeout(() => {
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }, 2000);
  };

  return (
    <section id="contact" className="section contact-section">
      <h2 className="section-title">Contact</h2>
      
      <div className="contact-content">
        <form className="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="organization">Organization</label>
            <input type="text" id="organization" name="organization" />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={6} required></textarea>
          </div>
          
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
        
        <div className="contact-info">
          <h3>Connect With Us</h3>
          
          <div className="social-links">
            <a href="https://bsky.app/profile/opensciencefdn.bsky.social" target="_blank" rel="noopener noreferrer">
              <span className="social-icon">🦋</span>
              Bluesky: @opensciencefdn.bsky.social
            </a>
            <a href="https://github.com/OpenScience-Foundation" target="_blank" rel="noopener noreferrer">
              <span className="social-icon">📁</span>
              GitHub: OpenScience-Foundation
            </a>
            <p className="social-item">
              <span className="social-icon">🐦</span>
              X/Twitter: TBD
            </p>
            <p className="social-item">
              <span className="social-icon">💼</span>
              LinkedIn: TBD
            </p>
            <p className="social-item">
              <span className="social-icon">✉️</span>
              Email: TBD
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
