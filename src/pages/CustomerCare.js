import { useEffect, useRef } from 'react';
import '../App.css';

function CustomerCare() {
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
          <h2 className="section-title zoom-in-title">Customer Care Services</h2>
          <p className="section-text zoom-in-text-content">
            At Crexbet99, we are committed to providing exceptional customer support around the clock. 
            Our dedicated team is here to assist you with any questions, concerns, or issues you may have.
            We pride ourselves on quick response times, expert assistance, and a commitment to your satisfaction.
          </p>

          <div className="services-grid" style={{ marginTop: '3rem' }}>
            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">🔄</div>
              <h3>24/7 Support</h3>
              <p>Our customer care team is available 24 hours a day, 7 days a week to assist you with any queries or issues. No matter when you need help, we're here for you.</p>
              <ul className="service-features">
                <li>✓ Round-the-clock availability</li>
                <li>✓ Instant response guarantee</li>
                <li>✓ Multi-channel support</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">💬</div>
              <h3>Live Chat</h3>
              <p>Get instant responses through our live chat feature. Connect with our support team in real-time for immediate assistance with any questions.</p>
              <ul className="service-features">
                <li>✓ Real-time communication</li>
                <li>✓ Average response time: 2 minutes</li>
                <li>✓ Available on all devices</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">📧</div>
              <h3>Email Support</h3>
              <p>Send us an email and we'll respond within 24 hours with detailed solutions to your queries. Perfect for complex issues requiring thorough investigation.</p>
              <ul className="service-features">
                <li>✓ Detailed written responses</li>
                <li>✓ Response within 24 hours</li>
                <li>✓ Follow-up support included</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">📱</div>
              <h3>WhatsApp Support</h3>
              <p>Contact us directly on WhatsApp for quick and convenient support. We're just a message away! Get instant help with screenshots and media sharing.</p>
              <ul className="service-features">
                <li>✓ Instant messaging</li>
                <li>✓ Media sharing support</li>
                <li>✓ Quick problem resolution</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">🔒</div>
              <h3>Account Security</h3>
              <p>Need help with account security? Our team can assist you with password resets, security settings, two-factor authentication, and more.</p>
              <ul className="service-features">
                <li>✓ Password recovery</li>
                <li>✓ Security settings help</li>
                <li>✓ Fraud prevention</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">💰</div>
              <h3>Payment Assistance</h3>
              <p>Get help with deposits, withdrawals, and payment-related queries. We ensure secure and fast transactions with multiple payment options.</p>
              <ul className="service-features">
                <li>✓ Multiple payment methods</li>
                <li>✓ Fast withdrawal processing</li>
                <li>✓ Transaction security</li>
              </ul>
            </div>
          </div>

          <div className="contact-info" style={{ marginTop: '4rem' }}>
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">💬</div>
              <h4>WhatsApp Support</h4>
              <p>Get instant help via WhatsApp. Our team responds within minutes.</p>
              <a href="https://wa.me/1234567890" className="whatsapp-link" target="_blank" rel="noopener noreferrer">
                Contact on WhatsApp
              </a>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Available 24/7</p>
            </div>
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">📧</div>
              <h4>Email Support</h4>
              <p>Send detailed queries via email for comprehensive assistance.</p>
              <p style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--color-accent-strong)', margin: '0.5rem 0' }}>support@crexbet99.com</p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Response within 24 hours</p>
            </div>
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">📞</div>
              <h4>Phone Support</h4>
              <p>Speak directly with our support team for immediate assistance.</p>
              <p className="contact-phone">+91-1234567890</p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Mon-Sun: 9 AM - 9 PM</p>
            </div>
          </div>

          <div className="contact-form" style={{ marginTop: '3rem' }}>
            <h3 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--color-text)' }}>Send us a Message</h3>
            <form className="form-animated">
              <input type="text" placeholder="Your Name" required className="input-animated" />
              <input type="email" placeholder="Your Email Address" required className="input-animated" />
              <textarea 
                placeholder="Your Message" 
                required 
                className="input-animated" 
                style={{ minHeight: '150px', resize: 'vertical', fontFamily: 'inherit' }}
              />
              <button type="submit" className="submit-button">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default CustomerCare;

