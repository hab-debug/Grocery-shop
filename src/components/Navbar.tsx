import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, Home, Package, Info, Mail } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const { cartCount } = useCart();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          FreshMart
        </Link>

        {/* Desktop Links */}
        <div className={styles.desktopLinks}>
          <Link to="/" className={styles.link}>Home</Link>
          <Link to="/products" className={styles.link}>Products</Link>
          <Link to="/about" className={styles.link}>About</Link>
          <Link to="/contact" className={styles.link}>Contact</Link>
        </div>

        {/* Cart */}
        <Link to="/cart" className={styles.cartIcon}>
          <ShoppingCart size={24} />
          {cartCount > 0 && <span className={styles.cartCount}>{cartCount}</span>}
        </Link>

        {/* Mobile Toggle - STANDALONE */}
        <button 
          className={styles.mobileToggle}
          onClick={() => setShowMenu(!showMenu)}
          type="button"
        >
          {showMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${showMenu ? styles.mobileMenuOpen : ''}`}>
        <Link to="/" className={styles.mobileLink} onClick={() => setShowMenu(false)}>
          <Home size={24} /> Home
        </Link>
        <Link to="/products" className={styles.mobileLink} onClick={() => setShowMenu(false)}>
          <Package size={24} /> Products
        </Link>
        <Link to="/about" className={styles.mobileLink} onClick={() => setShowMenu(false)}>
          <Info size={24} /> About
        </Link>
        <Link to="/contact" className={styles.mobileLink} onClick={() => setShowMenu(false)}>
          <Mail size={24} /> Contact
        </Link>
      </div>
    </header>
  );
};

export default Navbar;