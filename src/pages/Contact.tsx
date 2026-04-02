import React, { useState } from 'react';
import styles from '../styles/Contact.module.css';
import marketImg from '../assets/contact-market.jpg';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thanks! We\'ll respond within 24 hours.');
  };

  return (
    <div className={styles.contact}>
      <section className={styles.hero}>
        <h1>Get In Touch</h1>
        <p>Questions? Let's talk fresh produce!</p>
      </section>
      
      <section className={styles.content}>
        <div className={styles.contactInfo}>
          <h3>📍 Visit Us</h3>
          <p>Ilorin Central Market, Kwara State</p>
          <p>Mon-Sat 6AM-9PM</p>
          
          <h3>📱 Call Us</h3>
          <p>+234 800 123 4567</p>
          
          <img src={marketImg} alt="Market" className={styles.mapImage} />
        </div>
        
        <form className={styles.form} onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Your Name" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          <input 
            type="email" 
            placeholder="Your Email" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          <textarea 
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            rows={5}
            required
          />
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
};

export default Contact;