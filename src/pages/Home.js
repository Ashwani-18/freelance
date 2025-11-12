import { useEffect, useRef, useState } from 'react';
import '../App.css';

import heroImage from '../images/hero-cricket.jpg';
import cricketMain from '../images/cricket-main.jpg';
import customerSupportImg from '../images/customer-support.jpg';
import bettingPredictionsImg from '../images/betting-predictions.jpg';
import galleryImage1 from '../images/cricket-1.jpg';
import galleryImage2 from '../images/cricket-2.jpg';

function Home() {
  const sectionsRef = useRef([]);
  const heroRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const observerOptions = {
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      rootMargin: '0px 0px -120px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          entry.target.classList.add('zoom-in-animate');
          const ratio = entry.intersectionRatio;
          if (ratio > 0.6) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'scale(1) translateY(0)';
          } else if (ratio > 0.3) {
            entry.target.style.opacity = '0.85';
            entry.target.style.transform = 'scale(0.97) translateY(10px)';
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const timeoutId = setTimeout(() => {
      sectionsRef.current.forEach(section => {
        if (section) observer.observe(section);
      });

      const cards = document.querySelectorAll('.service-card, .contact-card, .feature-item, .stat-item');
      cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
      });

      const images = document.querySelectorAll('.zoom-image, .main-image, .service-img, .gallery-img');
      images.forEach((img, index) => {
        img.style.animationDelay = `${index * 0.15}s`;
        img.classList.add('zoom-in-out');
        observer.observe(img);
      });
    }, 120);

    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const windowHeight = window.innerHeight;

      if (heroRef.current) {
        const rate = scrolled * 0.65;
        const zoom = 1 + (scrolled / 700);
        const opacity = Math.max(0, 1 - scrolled / 350);
        heroRef.current.style.transform = `translate3d(0, ${rate}px, 0) scale(${Math.min(zoom, 1.35)})`;
        heroRef.current.style.opacity = opacity;
      }

      const parallaxSections = document.querySelectorAll('.fade-in-section');
      parallaxSections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        const elementTop = rect.top;
        const elementVisible = windowHeight - elementTop;
        if (elementVisible > 0) {
          const translateY = (windowHeight - elementTop) * (0.12 + index * 0.02);
          section.style.transform = `translate3d(0, ${translateY * 0.05}px, 0)`;
        }
      });

      const parallaxImages = document.querySelectorAll('.zoom-image, .main-image, .service-img, .gallery-img');
      parallaxImages.forEach((img, index) => {
        const rect = img.getBoundingClientRect();
        const elementTop = rect.top;
        const elementVisible = windowHeight - elementTop;
        if (elementVisible > -120 && elementVisible < windowHeight + 120) {
          const translateY = (windowHeight - elementTop) * (0.08 + (index % 3) * 0.03);
          img.style.transform = `translate3d(0, ${translateY}px, 0) scale(1.04)`;
        }
      });
    };

    let ticking = false;
    const optimizedScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', optimizedScroll, { passive: true });
    window.addEventListener('resize', optimizedScroll, { passive: true });
    handleScroll();

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
      window.removeEventListener('scroll', optimizedScroll);
      window.removeEventListener('resize', optimizedScroll);
    };
  }, []);

  return (
    <main className="main-content">
      <section
        id="home"
        className={`hero ${isVisible ? 'zoom-in' : ''}`}
        ref={el => (sectionsRef.current[0] = el)}
      >
        <div className="hero-background-animation"></div>
        <div className="hero-content">
          <h1 className={`hero-title ${isVisible ? 'zoom-in-text' : ''}`}>Prime Betting Intelligence</h1>
          <p className={`hero-subtitle ${isVisible ? 'zoom-in-text-delay' : ''}`}>
            Advanced odds insights, pro-level analytics, and instant Crexbet99 betting IDs. Build your edge with live strategy updates.
          </p>
          <a href="/get-id" className={`hero-cta shimmer-button ${isVisible ? 'zoom-in-button' : ''}`}>
            Activate Betting Access
          </a>
        </div>
        <div className="hero-image" ref={heroRef}>
          <img
            src={heroImage}
            alt="Cricket"
            className="hero-img floating zoom-image"
            loading="eager"
            decoding="async"
          />
        </div>
      </section>

      <section className="welcome-section fade-in-section" ref={el => (sectionsRef.current[1] = el)}>
        <div className="container">
          <h2 className="section-title zoom-in-title">Elite Betting Experience</h2>
          <p className="section-text zoom-in-text-content">
            Tap into pro-grade data, live betting signals, and a 24/7 trading desk built for Crexbet99 punters. Advanced models track odds swings,
            injury reports, and player momentum in real time.
          </p>

          <div className="features-grid">
            <div className="feature-item zoom-in-feature">
              <div className="feature-icon">⚡</div>
              <h3>Instant Activation</h3>
              <p>Deploy your betting ID in seconds with streamlined KYC and automated account ignition.</p>
            </div>
            <div className="feature-item zoom-in-feature">
              <div className="feature-icon">📈</div>
              <h3>Live Market Pulse</h3>
              <p>Monitor sharp odds movement and liquidity spikes with our live trading radar.</p>
            </div>
            <div className="feature-item zoom-in-feature">
              <div className="feature-icon">🧠</div>
              <h3>AI Betting Suite</h3>
              <p>Adaptive algorithms project line value and suggest multi-leg parlays on the fly.</p>
            </div>
            <div className="feature-item zoom-in-feature">
              <div className="feature-icon">🛡️</div>
              <h3>Secure Signals</h3>
              <p>Bank-level encryption, bankroll management dashboards, and 24/7 fraud monitoring.</p>
            </div>
          </div>

          <div className="cricket-image-placeholder">
            <img
              src={cricketMain}
              alt="Cricket"
              className="main-image slide-in-left zoom-image"
              loading="lazy"
              decoding="async"
            />
          </div>

          <a href="/get-id" className="cta-button zoom-in-button-delay">
            Launch Betting Console
          </a>
        </div>
      </section>

      <section className="services-section fade-in-section" ref={el => (sectionsRef.current[2] = el)}>
        <div className="container">
          <h2 className="section-title zoom-in-title">Pro Tools & Coverage</h2>
          <p className="section-subtitle zoom-in-text-content">
            Steer every session with verified Crexbet99 traders. We craft high-performance slips for cricket, IPL specials, and global exchanges.
          </p>

          <div className="services-grid">
            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">🎯</div>
              <h3>Precision Market Calls</h3>
              <p>Daily projections, beat-the-closer alerts, and multi-parameter odds modelling tailored for Crexbet99 punters.</p>
              <ul className="service-features">
                <li>Live line tracking</li>
                <li>Edge probability charts</li>
                <li>Custom stake plans</li>
              </ul>
              <div className="service-image">
                <img src={bettingPredictionsImg} alt="Betting Predictions" className="service-img zoom-image" loading="lazy" decoding="async" />
              </div>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">📞</div>
              <h3>Priority Trading Desk</h3>
              <p>Dedicated Crexbet99 deal team routes ID upgrades, limit boosts, and emergency hedge moves around the clock.</p>
              <ul className="service-features">
                <li>Instant WhatsApp desk</li>
                <li>Limit extension support</li>
                <li>Cash-out & hedge strategies</li>
              </ul>
              <div className="service-image">
                <img src={customerSupportImg} alt="Customer Support" className="service-img zoom-image" loading="lazy" decoding="async" />
              </div>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">🏆</div>
              <h3>IPL Command Center</h3>
              <p>Exclusive futures dashboards, live session overlays, and player performance blueprints for every IPL fixture.</p>
              <ul className="service-features">
                <li>In-play momentum feed</li>
                <li>Player prop heat-maps</li>
                <li>Premium contest offers</li>
              </ul>
              <a href="/ipl" className="service-link">Explore IPL intel →</a>
            </div>
          </div>

          <div className="stats-section zoom-in-stats">
            <div className="stat-item">
              <div className="stat-number">72K+</div>
              <div className="stat-label">Active Bettors</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">91%</div>
              <div className="stat-label">Signal Accuracy</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Trading Coverage</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15ms</div>
              <div className="stat-label">Odds Refresh</div>
            </div>
          </div>

          <div className="cricket-gallery">
            <div className="gallery-item zoom-on-hover">
              <img src={galleryImage1} alt="Cricket Match" className="gallery-img zoom-image" loading="lazy" decoding="async" />
            </div>
            <div className="gallery-item zoom-on-hover">
              <img src={galleryImage2} alt="Cricket Match" className="gallery-img zoom-image" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </section>

      <section id="customer-care" className="contact-section fade-in-section" ref={el => (sectionsRef.current[3] = el)}>
        <div className="container">
          <h2 className="section-title zoom-in-title">Signal Support Pods</h2>
          <p className="section-text zoom-in-text-content">
            Slot into our elite Crexbet99 operations bridge. Contact trading desks, request VIP IDs, or deploy custom bankroll strategies any time.
          </p>

          <div className="contact-info">
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">🌐</div>
              <h4>Crexbet99 Pro Suite</h4>
              <p>Access real-time dashboards, contest trackers, and bankroll audits via our secure web cockpit.</p>
              <a href="/get-id" className="contact-action-link">Upgrade ID →</a>
            </div>
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">💬</div>
              <h4>Rapid WhatsApp Desk</h4>
              <p>Trigger live chat with a Crexbet99 trader for slip diagnostics, hedging moves, or last-second lines.</p>
              <a href="https://wa.me/1234567890" className="whatsapp-link" target="_blank" rel="noopener noreferrer">
                Connect in Seconds
              </a>
            </div>
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">📞</div>
              <h4>Priority Call Line</h4>
              <p>Run play-by-play with our analysts. Execute hedges, request higher exposure, or sync upcoming contests.</p>
              <p className="contact-phone">+91-1234567890</p>
            </div>
          </div>

          <div className="contact-form">
            <form className="form-animated">
              <input type="email" placeholder="Enter your email address" required className="input-animated" />
              <button type="submit" className="submit-button">Request Trading Signal</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
