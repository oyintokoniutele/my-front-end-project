import React from 'react';

const Services = () => {
  return (
    <main>
      <section id="services">
        {/* Intro Section */}
        <div className="intro-section">
          <h3 id='sk'>
            At <strong>Styled By Koss</strong>, we specialize in creating beautiful, healthy hairstyles <br></br> that bring out your natural confidence. 
            Whether you’re looking for a fresh protective style,<br></br> a sleek ponytail, or a bold new look, we’ve got you covered.
          </h3>
        </div>

        {/* Services by Category */}
        <div className="service-categories">
          <h3>Protective Styles</h3>
          <div className="category-grid">
            <div className="category">
              <h4>Knotless Braids</h4>
              <p>Lightweight and versatile for a natural look.</p>
              <p><strong>Price:</strong> $100 - $150</p>
            </div>
            <div className="category">
              <h4>Box Braids</h4>
              <p>Classic style with neat and lasting results.</p>
              <p><strong>Price:</strong> $80 - $130</p>
            </div>
            <div className="category">
              <h4>Passion Twists</h4>
              <p>Soft, springy, and perfect for a relaxed vibe.</p>
              <p><strong>Price:</strong> $90 - $140</p>
            </div>
          </div>
        </div>

        <div className="service-categories">
          <h3>Weaves & Extensions</h3>
          <div className="category-grid">
            <div className="category">
              <h4>Sew-ins</h4>
              <p>Flawless, full-bodied look for any occasion.</p>
              <p><strong>Price:</strong> $70 - $120</p>
            </div>
            <div className="category">
              <h4>Closure/Frontal Install</h4>
              <p>Sleek finish for that perfect hairline.</p>
              <p><strong>Price:</strong> $80 - $160</p>
            </div>
            <div className="category">
              <h4>Wig Customization</h4>
              <p>Bleaching, plucking, and styling for a natural appearance.</p>
              <p><strong>Price:</strong> $50 - $100</p>
            </div>
          </div>
        </div>

        <div className="service-categories">
          <h3>Natural Hair Care</h3>
          <div className="category-grid">
            <div className="category">
              <h4>Wash & Blow-dry</h4>
              <p>Gentle cleansing and detangling.</p>
              <p><strong>Price:</strong> $40 - $70</p>
            </div>
            <div className="category">
              <h4>Silk Press</h4>
              <p>Smooth, shiny, and frizz-free results.</p>
              <p><strong>Price:</strong> $50 - $80</p>
            </div>
            <div className="category">
              <h4>Deep Conditioning Treatment</h4>
              <p>Revives and strengthens your hair.</p>
              <p><strong>Price:</strong> $30 - $60</p>
            </div>
          </div>
        </div>

        <div className="service-categories">
          <h3>Kids’ Hairstyles</h3>
          <div className="category-grid">
            <div className="category">
              <h4>Braids & Twists for Kids</h4>
              <p>Gentle, neat, and stylish for young ones.</p>
              <p><strong>Price:</strong> $30 - $60</p>
            </div>
          </div>
        </div>

        {/* Booking & Policies */}
        <div className="booking-policies">
          <h3>Booking Information</h3>
          <p>
            📅 <strong>Booking:</strong> Appointments can be made online through our Contact page or via WhatsApp.<br />
            💳 <strong>Deposit:</strong> A small deposit is required to secure your slot.<br />
            ⏰ <strong>Late Policy:</strong> Please arrive on time — a 15-minute grace period applies.
          </p>
        </div>

        {/* Gallery Teaser */}
        <div className="gallery-teaser">
          <h3>See Our Work</h3>
          <p>Check out our Gallery to see more stunning hairstyles we’ve created!</p>
          <a href="/gallery" className="cta-button">View Gallery</a>
        </div>

        {/* Call to Action */}
        <div className="cta-section">
          <h3>Ready for Your Next Hairstyle?</h3>
          <a href="/contact#appointment" className="cta-button">Book Your Appointment</a>
        </div>
      </section>
    </main>
  );
};

export default Services;