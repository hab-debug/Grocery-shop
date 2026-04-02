import React from 'react';
import styles from '../styles/Home.module.css';
import appleImg from '../assets/home-apple.jpg';
import dairyImg from '../assets/home-dairy.jpg';
import veggieImg from '../assets/home-veggie.jpg';

const Home: React.FC = () => (
  <div className={styles.home}>
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1>Fresh Groceries, Delivered Fast</h1>
        <p>Premium quality produce sourced daily from local farms in Kwara State.</p>
        <a href="/products" className={styles.cta}>Shop Fresh Now</a>
      </div>
      <div className={styles.heroImages}>
  <img src={appleImg} alt="Fresh Apples" className={styles.img1} />
  <img src={dairyImg} alt="Fresh Dairy" className={styles.img2} />
  <img src={veggieImg} alt="Fresh Vegetables" className={styles.img3} />
      </div>
    </section>

    <section className={styles.features}>
      <div className={styles.feature}>
        <h3>🌿 Farm Fresh</h3>
        <p>Harvested same day from local farms</p>
      </div>
      <div className={styles.feature}>
        <h3>🚚 Fast Delivery</h3>
        <p>2-hour delivery in Ilorin area</p>
      </div>
      <div className={styles.feature}>
        <h3>✅ Quality Guaranteed</h3>
        <p>100% satisfaction or refund</p>
      </div>
    </section>
  </div>
);

export default Home;