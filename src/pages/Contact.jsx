import { Link } from 'react-router-dom';
import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for your message, ${formData.name}! This is just a demo form.`);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="contact-page">
      <header className="page-header">
        <h1>Contact Us</h1>
        <nav className="breadcrumb">
          <Link to="/">Home</Link> / Contact
        </nav>
      </header>
      
      <main className="page-content">
        <div className="contact-container">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>
              This is a demo contact page showcasing form handling and routing 
              in a React application. Feel free to fill out the form below!
            </p>
            
            <div className="info-cards">
              <div className="info-card">
                <h4>📧 Email</h4>
                <p>demo@reactrouter.com</p>
              </div>
              <div className="info-card">
                <h4>📱 Phone</h4>
                <p>+1 (555) 123-4567</p>
              </div>
              <div className="info-card">
                <h4>📍 Address</h4>
                <p>123 React Street<br />Router City, RC 12345</p>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send us a message</h3>
              
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>
      
      <footer className="page-footer">
        <Link to="/about" className="back-link">← Visit About Page</Link>
        <Link to="/" className="home-link">Back to Home →</Link>
      </footer>
    </div>
  );
}

export default Contact;
