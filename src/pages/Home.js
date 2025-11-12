import { useEffect, useRef, useState } from 'react';
import '../App.css';

// Import images from src/images folder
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
    // Initial zoom animation on load
    setIsVisible(true);

    // Enhanced Intersection Observer for scroll animations - triggers earlier and more frequently
    const observerOptions = {
      threshold: [0, 0.1, 0.2, 0.3, 0.5, 0.7, 1.0],
      rootMargin: '0px 0px -100px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          entry.target.classList.add('zoom-in-animate');
          
          // Add more dramatic animations based on scroll position
          const ratio = entry.intersectionRatio;
          if (ratio > 0.5) {
            entry.target.style.transform = 'scale(1) translateY(0)';
            entry.target.style.opacity = '1';
          } else if (ratio > 0.3) {
            entry.target.style.transform = 'scale(0.95) translateY(10px)';
            entry.target.style.opacity = '0.8';
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections and elements after a small delay
    const timeoutId = setTimeout(() => {
      sectionsRef.current.forEach(section => {
        if (section) {
          observer.observe(section);
        }
      });

      // Enhanced animations for service cards with scroll parallax
      const serviceCards = document.querySelectorAll('.service-card');
      serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
        observer.observe(card);
      });

      // Enhanced animations for contact cards
      const contactCards = document.querySelectorAll('.contact-card');
      contactCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
      });

      // Enhanced zoom animations for images with parallax
      const images = document.querySelectorAll('.zoom-image');
      images.forEach((img, index) => {
        img.style.animationDelay = `${index * 0.2}s`;
        img.classList.add('zoom-in-out');
        observer.observe(img);
      });

      // Add scroll animations to feature items
      const featureItems = document.querySelectorAll('.feature-item');
      featureItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        observer.observe(item);
      });

      // Add scroll animations to stat items
      const statItems = document.querySelectorAll('.stat-item');
      statItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        observer.observe(item);
      });
    }, 100);

    // Enhanced scroll-based animations with parallax effects
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const windowHeight = window.innerHeight;
      
      // Hero parallax with more dramatic effect
      if (heroRef.current) {
        const rate = scrolled * 0.8;
        const zoom = 1 + (scrolled / 600);
        const opacity = Math.max(0, 1 - scrolled / 400);
        
        heroRef.current.style.transform = `translate3d(0, ${rate}px, 0) scale(${Math.min(zoom, 1.3)})`;
        heroRef.current.style.opacity = opacity;
      }

      // Parallax effect for sections
      const sections = document.querySelectorAll('.fade-in-section');
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        const elementTop = rect.top;
        const elementVisible = windowHeight - elementTop;
        
        if (elementVisible > 0) {
          const parallaxSpeed = 0.3 + (index * 0.1);
          const translateY = (windowHeight - elementTop) * parallaxSpeed;
          section.style.transform = `translate3d(0, ${translateY * 0.1}px, 0)`;
        }
      });

      // Parallax for images
      const parallaxImages = document.querySelectorAll('.zoom-image, .main-image, .service-img, .gallery-img');
      parallaxImages.forEach((img, index) => {
        const rect = img.getBoundingClientRect();
        const elementTop = rect.top;
        const elementVisible = windowHeight - elementTop;
        
        if (elementVisible > -100 && elementVisible < windowHeight + 100) {
          const parallaxSpeed = 0.5 + (index % 3) * 0.2;
          const translateY = (windowHeight - elementTop) * parallaxSpeed * 0.1;
          img.style.transform = `translate3d(0, ${translateY}px, 0) scale(1.05)`;
        }
      });

      // Scale cards on scroll
      const cards = document.querySelectorAll('.service-card, .contact-card, .feature-item');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const elementTop = rect.top;
        const elementVisible = windowHeight - elementTop;
        
        if (elementVisible > 0 && elementVisible < windowHeight) {
          const scale = 1 + (elementVisible / windowHeight) * 0.05;
          card.style.transform = `scale(${Math.min(scale, 1.05)}) translateY(${(windowHeight - elementVisible) * 0.1}px)`;
        }
      });
    };

    // Throttle scroll for better performance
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

    // Initial call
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
      {/* Hero Section */}
      <section id="home" className={`hero ${isVisible ? 'zoom-in' : ''}`} ref={el => (sectionsRef.current[0] = el)}>
        <div className="hero-background-animation"></div>
        <div className="hero-content">
          <h1 className={`hero-title ${isVisible ? 'zoom-in-text' : ''}`}>Welcome to Crexbet99</h1>
          <p className={`hero-subtitle ${isVisible ? 'zoom-in-text-delay' : ''}`}>Get your ID now, message us on WhatsApp for 24 x 7 superfast services</p>
          <a href="/get-id" className={`hero-cta shimmer-button ${isVisible ? 'zoom-in-button' : ''}`}>Get New Crexbet99 ID</a>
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

      {/* Welcome Section */}
      <section className="welcome-section fade-in-section" ref={el => (sectionsRef.current[1] = el)}>
        <div className="container">
          <h2 className="section-title zoom-in-title">Welcome to Crexbet99</h2>
          <p className="section-text zoom-in-text-content">At Crexbet99, we provide exceptional online cricket betting predictions and customer care to enhance your gaming experience at crexbet99.com. Join thousands of satisfied users who trust us for accurate predictions, secure transactions, and round-the-clock support.</p>
          <div className="features-grid">
            <div className="feature-item zoom-in-feature">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Get your ID instantly and start betting within minutes</p>
            </div>
            <div className="feature-item zoom-in-feature">
              <div className="feature-icon">🔒</div>
              <h3>100% Secure</h3>
              <p>Your data and transactions are protected with bank-level security</p>
            </div>
            <div className="feature-item zoom-in-feature">
              <div className="feature-icon">🎯</div>
              <h3>Expert Predictions</h3>
              <p>Get accurate betting predictions from our expert analysts</p>
            </div>
            <div className="feature-item zoom-in-feature">
              <div className="feature-icon">💎</div>
              <h3>Premium Support</h3>
              <p>24/7 customer support via WhatsApp, email, and phone</p>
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
          <a href="/get-id" className="cta-button zoom-in-button-delay">Get New Crexbet99 ID</a>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section fade-in-section" ref={el => (sectionsRef.current[2] = el)}>
        <div className="container">
          <h2 className="section-title zoom-in-title">Exclusive Betting Services</h2>
          <p className="section-subtitle zoom-in-text-content">Explore premier online cricket betting and expert predictions at crexbet99 for an exciting experience. We offer comprehensive betting solutions tailored to your needs.</p>

          <div className="services-grid">
            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">📞</div>
              <h3>24/7 Customer Support</h3>
              <p>Our dedicated team is available round the clock to assist you with all inquiries regarding betting and services. Get instant help via WhatsApp, email, or phone.</p>
              <ul className="service-features">
                <li>✓ Instant Response</li>
                <li>✓ Multi-language Support</li>
                <li>✓ Expert Assistance</li>
              </ul>
              <div className="service-image">
                <img 
                  src={customerSupportImg} 
                  alt="Customer Support" 
                  className="service-img zoom-image" 
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">🎯</div>
              <h3>Expert Betting Predictions</h3>
              <p>Access expert predictions designed to enhance your online cricket betting and increase your chances of winning. Our analysts use advanced algorithms and match analysis.</p>
              <ul className="service-features">
                <li>✓ Data-Driven Analysis</li>
                <li>✓ High Success Rate</li>
                <li>✓ Real-time Updates</li>
              </ul>
              <div className="service-image">
                <img 
                  src={bettingPredictionsImg} 
                  alt="Betting Predictions" 
                  className="service-img zoom-image" 
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="service-card card-hover zoom-in-card">
              <div className="service-icon">🏆</div>
              <h3>IPL Special Services</h3>
              <p>Get specialized IPL betting predictions, live match updates, and exclusive offers during the IPL season. Don't miss out on the biggest cricket tournament.</p>
              <ul className="service-features">
                <li>✓ Match Predictions</li>
                <li>✓ Live Score Updates</li>
                <li>✓ Special Bonuses</li>
              </ul>
              <div className="service-image">
                <img 
                  src={customerSupportImg} 
                  alt="Customer Support" 
                  className="service-img zoom-image" 
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="join-section">
            <h3>Join crexbet99 today!</h3>
            <a href="/get-id" className="cta-button">Get started now!</a>
          </div>

          <div className="stats-section zoom-in-stats">
            <div className="stat-item">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <div className="stat-label">Success Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Secure Platform</div>
            </div>
          </div>

          <div className="cricket-gallery">
            <div className="gallery-item zoom-on-hover">
              <img 
                src={galleryImage1} 
                alt="Cricket Match" 
                className="gallery-img zoom-image" 
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="gallery-item zoom-on-hover">
              <img 
                src={galleryImage2} 
                alt="Cricket Match" 
                className="gallery-img zoom-image" 
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="customer-care" className="contact-section fade-in-section" ref={el => (sectionsRef.current[3] = el)}>
        <div className="container">
          <h2 className="section-title zoom-in-title">Contact Us</h2>
          <p className="section-text zoom-in-text-content">Reach out for support on cricket betting and customer care. Our team is ready to assist you with any questions or concerns.</p>

          <div className="contact-info">
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">🌐</div>
              <h4>Crexbet99 Online Cricket ID</h4>
              <p>Visit <strong>crexbet99.com</strong> for online cricket betting tips, predictions, and exclusive offers.</p>
              <a href="/get-id" className="contact-action-link">Get Your ID Now</a>
            </div>
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">💬</div>
              <h4>Crexbet99 WhatsApp Number</h4>
              <p>Get instant support via WhatsApp. Our team responds within minutes.</p>
              <a href="https://wa.me/1234567890" className="whatsapp-link" target="_blank" rel="noopener noreferrer">
                Contact on WhatsApp
              </a>
            </div>
            <div className="contact-card card-float zoom-in-card">
              <div className="contact-icon">📞</div>
              <h4>Crexbet99 Customer Care Number</h4>
              <p>Available 24/7 for your support. Call us anytime for assistance.</p>
              <p className="contact-phone">+91-1234567890</p>
            </div>
          </div>

          <div className="contact-form">
            <form className="form-animated">
              <input type="email" placeholder="Enter your email address" required className="input-animated" />
              <button type="submit" className="submit-button">Submit your request now</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;