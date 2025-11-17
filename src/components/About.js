import React from 'react';

const About = () => {
  return (
    <main>
      <section id="about">
        <div className="about-content">
          <h2>ABOUT US</h2>
          <p>At Styled By Koss, we transform every strand into a statement. What began as a passion for beauty 
            <br />and self expression has grown into a trusted brand dedicated to creating looks that turn heads and boost confidence. 
            <br /><br />We believe hair is more than style, it's identity, power, and art. That's why we're committed to quality, creativity, and 
            <br />care in evertything we do. Our mission is simple: <em>to make every client feel as flawless as they look.</em></p>
          
          {/* Our Story */}
          <div className="our-story">
            <h3>Our Story</h3>
            <p>Founded in 2020, Styled By Koss began as a small passion project born from a simple love for making people feel beautiful and confident.<br></br> What started in a modest space with a few clients soon became something much greater — a creative journey filled with growth, learning, and countless transformations.<br></br>

  Every braid, twist, and install became more than just a hairstyle — it became a connection, a shared moment of joy, and a reflection of self-expression.<br></br> Through dedication and care, Styled By Koss has grown into a trusted name in hairstyling, known for bringing out the best in every client who walks through our doors.<br></br>

  Our story is still being written, one style and one smile at a time. 💕</p>
          </div>
          
          {/* Our Values - Styled Unordered List */}
  <div className="values">
    <h3>Our Values</h3>
    <ul className="value-list">
      <li className="value-item">
        <h4>✨ Quality</h4>
        <p>Only the best hair extensions and products</p>
      </li>
      <li className="value-item">
        <h4>💖 Care</h4>
        <p>Protecting and maintaining your natural hair</p>
      </li>
      <li className="value-item">
        <h4>🎨 Creativity</h4>
        <p>Unique, personalized styles for every client</p>
      </li>
    </ul>
  </div>
          
          {/* Meet the Stylist */}
          <div className="stylist-profile">
            <h3>Meet Koss</h3>
            <img 
              src="fep8.jpeg" 
              alt="Koss - Hair Stylist" 
              className="stylist-image"
            />
            <p>Certified hair stylist with 5+ years of experience</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;