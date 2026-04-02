import React from 'react';
import styles from '../styles/Footer.module.css';

const Footer: React.FC = () => (
  <footer className={styles.footer}>
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.col}>
          <h3>FreshMart</h3>
          <p>Premium groceries delivered to your door in Ilorin & beyond.</p>
        </div>
        <div className={styles.col}>
          <h4>Quick Links</h4>
          <a href="/products">Products</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>
        <div className={styles.col}>
          <h4>Contact</h4>
          <p>📍 Ilorin, Kwara State</p>
          <p>📱 +234 800 FRESH</p>
          <p>✉️ hello@freshmart.ng</p>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; 2026 FreshMart. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;