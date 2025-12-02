import './BinThere.css';
import heroImage from '../assets/binthere-hero.jpg';
import truckImage from '../assets/binthere-truck.jpg';
import workerImage from '../assets/binthere-worker.jpg';
import bulkyImage from '../assets/binthere-bulky.jpg';

const BinThere = () => {
  return (
    <div className="binthere">
      <nav className="navbar">
        <div className="navbar-container">
          <div className="logo">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 2h12v2H6V2zm-2 4V4h16v2H4zm15 14H5l1-14h12l1 14zM8 8v10h2V8H8zm6 0v10h2V8h-2z"/>
              </svg>
            </div>
            <span className="logo-text">BinThere</span>
          </div>
          <div className="nav-links">
            <a href="#request">Request Pickup</a>
            <a href="#status">Pickup Status</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About Us</a>
            <button className="nav-btn">Schedule My Pickup</button>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-badge">Smart Waste Management</span>
            <h1 className="hero-title">
              Never Miss a Pickup Again with <span className="highlight">Real-Time Waste</span> Collection
            </h1>
            <p className="hero-desc">
              Schedule regular and bulky waste pickups in seconds. Track your driver in real-time. Get instant notifications. Say goodbye to overflowing bins and missed collections.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                Schedule My Pickup
              </button>
              <button className="btn-secondary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Track Pickup
              </button>
            </div>
            <p className="hero-note">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
              No credit card required • Free for regular pickups
            </p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-value">10k+</span>
                <span className="stat-label">Active Users</span>
              </div>
              <div className="stat">
                <span className="stat-value">98%</span>
                <span className="stat-label">On-Time Rate</span>
              </div>
              <div className="stat">
                <span className="stat-value">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <img src={heroImage} alt="Garbage truck picking up trash bins" />
            <div className="driver-card">
              <div className="driver-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                </svg>
              </div>
              <div className="driver-info">
                <span className="driver-label">Driver Arriving</span>
                <span className="driver-time">5 minutes</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-curve"></div>
      </section>

      <section className="how-it-works">
        <div className="section-container">
          <h2 className="section-title">How BinThere Works</h2>
          <p className="section-desc">Three simple steps to a cleaner, more organized waste management experience</p>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Request Pickup</h3>
              <p>Schedule regular or bulky waste collection through our app or website in under 60 seconds. Choose your preferred date and time.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Track in Real-Time</h3>
              <p>Get instant notifications when your driver is assigned and watch their location on a live map as they approach your location.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Done & Confirmed</h3>
              <p>Receive confirmation once pickup is complete with photo proof and digital receipt. Rate your experience and you're all set!</p>
            </div>
          </div>
          <div className="cta-box">
            <img src={truckImage} alt="Municipal Refuse Truck" />
            <div className="cta-content">
              <h3>Ready to Simplify Your Waste Collection?</h3>
              <p>Join thousands of residents who never worry about missed pickups again. Start scheduling today.</p>
              <button className="btn-primary">Get Started Now</button>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-container">
          <span className="section-badge">Complete Solution</span>
          <h2 className="section-title">Everything You Need for Seamless Waste Management</h2>
          <p className="section-desc">From regular weekly pickups to special bulky waste removal, we've got you covered with professional service and smart technology</p>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <h3>Flexible Scheduling</h3>
              <p>Book pickups for any date and time that works for you. Recurring schedules or one-time requests—your choice.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h3>Live GPS Tracking</h3>
              <p>Watch your driver's real-time location on the map. Know exactly when they'll arrive at your doorstep.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
              </div>
              <h3>Instant Notifications</h3>
              <p>Get push notifications for every step—from driver assignment to completion confirmation.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                </svg>
              </div>
              <h3>Bulky Waste Removal</h3>
              <p>Furniture, appliances, electronics—we handle special waste with secure online payment and hassle-free service.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
              </div>
              <h3>Photo Proof</h3>
              <p>Receive photo confirmation when pickup is complete. Full transparency and accountability with every collection.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              </div>
              <h3>24/7 Support</h3>
              <p>Need help? Our customer support team is available around the clock to assist with any questions or issues.</p>
            </div>
          </div>
          <div className="stats-row">
            <div className="stat-box">
              <span className="stat-value">500+</span>
              <span className="stat-label">Drivers Online</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">15m</span>
              <span className="stat-label">Avg. Response Time</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">1M+</span>
              <span className="stat-label">Pickups Completed</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">4.9</span>
              <span className="stat-label">Average Rating</span>
            </div>
          </div>
        </div>
      </section>

      <section className="services">
        <div className="section-container">
          <div className="service-block">
            <div className="service-image">
              <img src={workerImage} alt="Garbage worker" />
            </div>
            <div className="service-content">
              <span className="service-badge">Regular Service</span>
              <h2>Weekly & Bi-Weekly Waste Collection</h2>
              <p>Set up recurring pickups for your regular household waste. Our drivers follow optimized routes to ensure timely, reliable service every single time.</p>
              <ul className="service-list">
                <li>
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  <div>
                    <strong>Automated Scheduling</strong>
                    <span>Set it once and forget it—weekly pickups happen automatically</span>
                  </div>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  <div>
                    <strong>Reminder Notifications</strong>
                    <span>Get alerts the night before so you never forget to put out your bins</span>
                  </div>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  <div>
                    <strong>100% Free</strong>
                    <span>Regular waste pickup is completely free for all residents</span>
                  </div>
                </li>
              </ul>
              <button className="btn-primary">Schedule Regular Pickup</button>
            </div>
          </div>

          <div className="service-block reverse">
            <div className="service-content">
              <span className="service-badge">Special Service</span>
              <h2>Bulky & Special Waste Removal</h2>
              <p>Got furniture, appliances, or electronics to dispose of? We handle large items with care, providing secure payment options and professional removal service.</p>
              <ul className="service-list">
                <li>
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  <div>
                    <strong>Transparent Pricing</strong>
                    <span>Get instant quotes based on item type and size before booking</span>
                  </div>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  <div>
                    <strong>Secure Payment</strong>
                    <span>Pay safely online with credit card or digital wallet integration</span>
                  </div>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  <div>
                    <strong>Eco-Friendly Disposal</strong>
                    <span>We ensure proper recycling and disposal at certified facilities</span>
                  </div>
                </li>
              </ul>
              <button className="btn-secondary-dark">View Pricing</button>
            </div>
            <div className="service-image">
              <img src={bulkyImage} alt="Garbage transport" />
              <div className="price-tag">
                <span className="price-label">Starting at</span>
                <span className="price-value">$25</span>
                <span className="price-unit">per item</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="section-container">
          <h2>Ready to Experience Stress-Free Waste Collection?</h2>
          <p>Join over 10,000 residents who have already switched to BinThere for smarter, more reliable waste management. Schedule your first pickup today—it's free!</p>
          <div className="cta-buttons">
            <button className="btn-primary-lg">Schedule My First Pickup</button>
            <button className="btn-secondary-lg">Track Existing Pickup</button>
          </div>
          <p className="cta-note">No credit card required • Setup in under 60 seconds • 24/7 support available</p>
          <div className="cta-badges">
            <span className="badge">Mobile App</span>
            <span className="badge">Live Alerts</span>
            <span className="badge">GPS Tracking</span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">
                <div className="logo-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 2h12v2H6V2zm-2 4V4h16v2H4zm15 14H5l1-14h12l1 14zM8 8v10h2V8H8zm6 0v10h2V8h-2z"/>
                  </svg>
                </div>
                <span className="logo-text">BinThere</span>
              </div>
              <p>Smart waste management for modern communities. Schedule pickups, track drivers, and never miss a collection again.</p>
            </div>
            <div className="footer-links">
              <h4>Services</h4>
              <a href="#">Regular Pickup</a>
              <a href="#">Bulky Waste</a>
              <a href="#">Recycling</a>
              <a href="#">Commercial</a>
            </div>
            <div className="footer-links">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Press</a>
              <a href="#">Contact</a>
            </div>
            <div className="footer-links">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Track Pickup</a>
              <a href="#">Pricing</a>
              <a href="#">FAQs</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2024 BinThere. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BinThere;