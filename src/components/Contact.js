import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    service: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
      service: ''
    });
  };

  return (
    <main>
      <section id="contacts">
        {/* Introduction */}
        <div className="contact-intro">
          <p>It’s glow-up time, babe! Book your appointment below or reach out if you’ve got questions<br></br> — Styled by Koss has you covered.</p>
        </div>

        {/* Contact Form */}
        <div className="contact-form" id = "appointment">
          <h3>Book an Appointment</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input 
                type="text" 
                name="name" 
                placeholder="Your Name" 
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <input 
                type="email" 
                name="email" 
                placeholder="Your Email" 
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <input 
                type="tel" 
                name="phone" 
                placeholder="Your Phone" 
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <select 
                name="service" 
                value={formData.service}
                onChange={handleChange}
              >
                <option value="">Select Service</option>
                <option value="braids">Braids</option>
                <option value="curls">Weaves and Extensions</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <textarea 
                name="message" 
                placeholder="Your Message" 
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>

        <h2>Contact Us</h2>
        {/* Contact Information */}
        <div className="contact-info">
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="mailto:kosii.ud1@gmail.com">📧: kosii.ud1@gmail.com</a></li>
            <li><a href="tel:+14168908151">📞: +1 416-890-8151</a></li>
            <li><a href="https://www.instagram.com/styledbykoss  " target="_blank" rel="noopener noreferrer">📷: styledbykoss</a></li>
            <li>📍: Kingston, ON (Service location)</li>
          </ul>
        </div>

        {/* Business Hours */}
        <div className="business-hours">
          <h3>Business Hours</h3>
          <p>Monday - Friday: 9:00 AM - 6:00 PM<br />
             Saturday: 10:00 AM - 5:00 PM<br />
             Sunday: Closed</p>
        </div>
      </section>
    </main>
  );
};

export default Contact;