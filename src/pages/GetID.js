import { useEffect, useRef } from 'react';
import '../App.css';

function GetID() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          entry.target.classList.add('zoom-in-animate');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    setTimeout(() => {
      sectionsRef.current.forEach(section => {
        if (section) {
          observer.observe(section);
        }
      });

      const cards = document.querySelectorAll('.service-card, .contact-card');
      cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
        card.classList.add('zoom-in-card');
      });
    }, 100);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <main className="main-content">
      <section className="welcome-section fade-in-section" ref={el => (sectionsRef.current[0] = el)}>
        <div className="container">
          <h2 className="section-title zoom-in-title">Get Your Crexbet99 ID</h2>
          <p className="section-text zoom-in-text-content">
            Join thousands of satisfied users and start your cricket betting journey with Crexbet99. 
            Get your ID today and enjoy exclusive betting predictions, 24/7 support, and exciting rewards.
            Our streamlined registration process takes just minutes, and you'll be betting in no time!
          </p>

          <div className="services-grid" style={{ marginTop: '3rem' }}>
            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">⚡</div>
              <h3>Instant Registration</h3>
              <p>Get your ID instantly. Our streamlined registration process takes just a few minutes to complete. No lengthy forms or complicated procedures.</p>
              <ul className="service-features">
                <li>✓ Quick 3-step process</li>
                <li>✓ Instant ID generation</li>
                <li>✓ No verification delays</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">🎁</div>
              <h3>Welcome Bonus</h3>
              <p>New users get exclusive welcome bonuses and special offers to kickstart their betting experience. Start with extra credits and special promotions.</p>
              <ul className="service-features">
                <li>✓ Generous welcome bonus</li>
                <li>✓ Special promotions</li>
                <li>✓ Referral rewards</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">🔐</div>
              <h3>Secure & Safe</h3>
              <p>Your data and transactions are protected with industry-leading security measures. We use bank-level encryption to keep your information safe.</p>
              <ul className="service-features">
                <li>✓ SSL encryption</li>
                <li>✓ Secure payment gateway</li>
                <li>✓ Privacy protection</li>
              </ul>
            </div>
          </div>

          <div className="join-section" style={{ marginTop: '4rem' }}>
            <h3>Ready to Get Started?</h3>
            <p style={{ marginBottom: '2rem', fontSize: '1.1rem', color: 'var(--color-text-muted)' }}>
              Follow these simple steps to get your Crexbet99 ID:
            </p>
            <div style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto 2rem' }}>
              <div style={{ marginBottom: '1.5rem', padding: '1.5rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '10px' }}>
                <h4 style={{ color: 'var(--color-accent)', marginBottom: '0.5rem' }}>Step 1: Contact Us</h4>
                <p>Reach out to us via WhatsApp or email to begin the registration process.</p>
              </div>
              <div style={{ marginBottom: '1.5rem', padding: '1.5rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '10px' }}>
                <h4 style={{ color: 'var(--color-accent)', marginBottom: '0.5rem' }}>Step 2: Provide Details</h4>
                <p>Share your basic information with our support team for account creation.</p>
              </div>
              <div style={{ marginBottom: '1.5rem', padding: '1.5rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '10px' }}>
                <h4 style={{ color: 'var(--color-accent)', marginBottom: '0.5rem' }}>Step 3: Get Your ID</h4>
                <p>Receive your unique Crexbet99 ID and start betting immediately!</p>
              </div>
            </div>
            <a href="https://wa.me/1234567890" className="cta-button" target="_blank" rel="noopener noreferrer">
              Get Your ID Now via WhatsApp
            </a>
          </div>

          <div className="contact-info" style={{ marginTop: '4rem' }}>
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">💬</div>
              <h4>WhatsApp Registration</h4>
              <p>Get your ID instantly via WhatsApp. Fastest and most convenient method.</p>
              <a href="https://wa.me/1234567890" className="whatsapp-link" target="_blank" rel="noopener noreferrer">
                Click to Chat on WhatsApp
              </a>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Fastest way to get your ID</p>
            </div>
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">📧</div>
              <h4>Email Registration</h4>
              <p>Send us your details via email for registration assistance.</p>
              <p style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--color-accent-strong)', margin: '0.5rem 0' }}>register@crexbet99.com</p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Send us your details</p>
            </div>
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">📞</div>
              <h4>Phone Registration</h4>
              <p>Call us directly for personalized registration assistance.</p>
              <p className="contact-phone">+91-1234567890</p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Call us for assistance</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default GetID;

