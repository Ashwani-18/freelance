import { useEffect, useRef } from 'react';
import '../App.css';
import galleryImage1 from '../images/cricket-1.jpg';
import galleryImage2 from '../images/cricket-2.jpg';

function IPL() {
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

      const cards = document.querySelectorAll('.service-card');
      cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
        card.classList.add('zoom-in-card');
      });

      const images = document.querySelectorAll('.gallery-img');
      images.forEach((img, index) => {
        img.classList.add('zoom-image');
        img.style.animationDelay = `${index * 0.3}s`;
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
          <h2 className="section-title zoom-in-title">IPL Online ID</h2>
          <p className="section-text zoom-in-text-content">
            Experience the thrill of IPL betting with Crexbet99. Get your specialized IPL Online ID and 
            enjoy exclusive predictions, live updates, and exciting betting opportunities throughout the IPL season.
            Don't miss out on the biggest cricket tournament of the year!
          </p>

          <div className="services-grid" style={{ marginTop: '3rem' }}>
            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">🏏</div>
              <h3>IPL Match Predictions</h3>
              <p>Get expert predictions for every IPL match. Our team analyzes team performance, player stats, and match conditions to provide accurate predictions.</p>
              <ul className="service-features">
                <li>✓ Pre-match analysis</li>
                <li>✓ In-play predictions</li>
                <li>✓ High accuracy rate</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">📊</div>
              <h3>Live Match Updates</h3>
              <p>Stay updated with real-time match scores, player performances, and betting odds throughout the IPL season. Never miss a moment of the action.</p>
              <ul className="service-features">
                <li>✓ Real-time scores</li>
                <li>✓ Live betting odds</li>
                <li>✓ Player statistics</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">🎯</div>
              <h3>Team Analysis</h3>
              <p>Comprehensive analysis of all IPL teams including player form, head-to-head records, and pitch conditions. Make informed betting decisions.</p>
              <ul className="service-features">
                <li>✓ Team performance stats</li>
                <li>✓ Player form analysis</li>
                <li>✓ Pitch condition reports</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">💰</div>
              <h3>Special IPL Offers</h3>
              <p>Exclusive bonuses and offers during the IPL season. Get extra credits and special betting opportunities that you won't find anywhere else.</p>
              <ul className="service-features">
                <li>✓ Match-day bonuses</li>
                <li>✓ Tournament specials</li>
                <li>✓ Cashback offers</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">📱</div>
              <h3>Mobile Betting</h3>
              <p>Bet on IPL matches on the go with our mobile-friendly platform. Access your account anytime, anywhere. Perfect for busy schedules.</p>
              <ul className="service-features">
                <li>✓ Mobile-optimized</li>
                <li>✓ Quick bet placement</li>
                <li>✓ Push notifications</li>
              </ul>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">🏆</div>
              <h3>Tournament Predictions</h3>
              <p>Get predictions for tournament winners, top run-scorers, top wicket-takers, and other IPL awards. Bet on season-long outcomes.</p>
              <ul className="service-features">
                <li>✓ Winner predictions</li>
                <li>✓ Top player bets</li>
                <li>✓ Award predictions</li>
              </ul>
            </div>
          </div>

          <div className="join-section" style={{ marginTop: '4rem' }}>
            <h3>Get Your IPL Online ID Today!</h3>
            <p style={{ marginBottom: '2rem', fontSize: '1.1rem', color: 'var(--color-text-muted)' }}>
              Don't miss out on the IPL action. Get your specialized IPL Online ID and start betting on your favorite teams.
            </p>
            <a href="/get-id" className="cta-button">Get IPL Online ID Now</a>
          </div>

          <div className="cricket-gallery" style={{ marginTop: '4rem' }}>
            <div className="gallery-item zoom-on-hover">
              <img 
                src={galleryImage1} 
                alt="IPL Cricket Match" 
                className="gallery-img zoom-image" 
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="gallery-item zoom-on-hover">
              <img 
                src={galleryImage2} 
                alt="IPL Cricket Match" 
                className="gallery-img zoom-image" 
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div style={{ marginTop: '4rem', padding: '2rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '15px' }}>
            <h3 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--color-text)' }}>Why Choose Crexbet99 for IPL Betting?</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              <div style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--color-accent)', marginBottom: '0.5rem' }}>✓ Expert Predictions</h4>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>Our team of experts provides accurate predictions based on thorough analysis.</p>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--color-accent)', marginBottom: '0.5rem' }}>✓ 24/7 Support</h4>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>Round-the-clock customer support to assist you during IPL matches.</p>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--color-accent)', marginBottom: '0.5rem' }}>✓ Fast Withdrawals</h4>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>Quick and secure withdrawal process for your winnings.</p>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--color-accent)', marginBottom: '0.5rem' }}>✓ Secure Platform</h4>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>Your data and transactions are protected with advanced security.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default IPL;

