import React from 'react';

const Home = () => {
  return (
    <main>
      <section id="home">
        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-content fade-in">
            <h1>FROM BUNDLES TO BOMBSHELL!</h1>
            <p>WELCOME TO STYLED BY KOSS</p>
            <a href="/contact#appointment" className="cta-button">Book Us Now</a>
          </div>
          <div className="hero-image">
            <img src="fep6.jpeg" alt="Beautiful Hair Styling" />
          </div>
        </div>
        
        {/* Features Section */}
        <div className="features-section">
          <h2>Why Choose Us</h2>
          <div className="feature-cards">
            <div className="feature-card">
              <h3>✨ Premium Quality</h3>
              <p>Only the finest hair extensions for lasting beauty</p>
            </div>
            <div className="feature-card">
              <h3>👩‍🎨 Expert Stylists</h3>
              <p>Skilled professionals with years of experience</p>
            </div>
            <div className="feature-card">
              <h3>⏰ Flexible Scheduling</h3>
              <p>Book appointments that work with your schedule</p>
            </div>
          </div>
        </div>
        
        {/* Testimonials Section */}
        <div className="testimonials-section">
          <h2>What Our Clients Say</h2>
          <div className="testimonial-cards">
            <div className="testimonial-card">
              <p>"Absolutely stunning work! My braids lasted 3 months and looked fresh the entire time. Koss is a true artist!"</p>
              <p><em>- Jessica R.</em></p>
            </div>
            <div className="testimonial-card">
              <p>"Professional, friendly, and incredibly talented. The best hair experience I've ever had!"</p>
              <p><em>- Maria S.</em></p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;