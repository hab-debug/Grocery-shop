import React from 'react';
import styles from '../styles/About.module.css';

import farmImg from '../assets/about-farm.jpg';
import marketImg from '../assets/about-market.jpg';

const About: React.FC = () => (
  <div className={styles.about}>
    <section className={styles.hero}>
      <h1>About FreshMart</h1>
      <p>Your trusted local grocery partner since 2025</p>
    </section>
    
    <section className={styles.story}>
      <div className={styles.image}>
  <img src={farmImg} alt="Our farm" />
<img src={marketImg} alt="Market" className={styles.mapImage} />
      </div>
      <div className={styles.text}>
        <h2>Our Story</h2>
        <p>Started in Ilorin by local farmers passionate about fresh produce. From small market stall to city-wide delivery in just 1 year.</p>
        <div className={styles.stats}>
          <div><span>500+</span><br/>Happy Customers</div>
          <div><span>50+</span><br/>Local Farmers</div>
          <div><span>98%</span><br/>On-time Delivery</div>
        </div>
      </div>
    </section>
  </div>
);

export default About;