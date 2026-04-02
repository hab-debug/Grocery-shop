import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import styles from '../styles/Products.module.css';

// Image imports (use your local files or URLs)
import applesImg from '../assets/images/apples.jpg';
import bananasImg from '../assets/images/bananas.jpg';
import avocadosImg from '../assets/images/avocados.jpg';
import lettuceImg from '../assets/images/lettuce.jpg';
import tomatoesImg from '../assets/images/tomatoes.jpg';
import broccoliImg from '../assets/images/broccoli.jpg';
import milkImg from '../assets/images/milk.jpg';
import yogurtImg from '../assets/images/yogurt.jpg';
import eggsImg from '../assets/images/eggs.jpg';
import sourdoughImg from '../assets/images/sourdough.jpg';
import croissantsImg from '../assets/images/croissants.jpg';
import orangeJuiceImg from '../assets/images/orange-juice.jpg';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

const Products: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { cart, addToCart } = useCart();

  const allProducts: Product[] = [
    { id: 1, name: 'Organic Red Apples', price: 2.99, image: applesImg, category: 'Fruits', rating: 4.9 },
    { id: 2, name: 'Fresh Yellow Bananas', price: 1.49, image: bananasImg, category: 'Fruits', rating: 4.8 },
    { id: 3, name: 'Hass Avocados', price: 3.99, image: avocadosImg, category: 'Fruits', rating: 4.7 },
    { id: 4, name: 'Romaine Lettuce', price: 1.99, image: lettuceImg, category: 'Vegetables', rating: 4.6 },
    { id: 5, name: 'Cherry Tomatoes', price: 4.49, image: tomatoesImg, category: 'Vegetables', rating: 4.9 },
    { id: 6, name: 'Fresh Broccoli', price: 2.79, image: broccoliImg, category: 'Vegetables', rating: 4.5 },
    { id: 7, name: 'Organic Whole Milk', price: 3.29, image: milkImg, category: 'Dairy', rating: 4.8 },
    { id: 8, name: 'Greek Yogurt', price: 4.99, image: yogurtImg, category: 'Dairy', rating: 4.9 },
    { id: 9, name: 'Free Range Eggs (12)', price: 5.49, image: eggsImg, category: 'Dairy', rating: 4.7 },
    { id: 10, name: 'Artisan Sourdough', price: 2.99, image: sourdoughImg, category: 'Bakery', rating: 4.9 },
    { id: 11, name: 'Fresh Croissants', price: 3.79, image: croissantsImg, category: 'Bakery', rating: 4.8 },
    { id: 12, name: 'Fresh Orange Juice', price: 4.29, image: orangeJuiceImg, category: 'Beverages', rating: 4.6 }
  ];

  const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Bakery', 'Beverages'];

  const filteredProducts = allProducts.filter(product => 
    (selectedCategory === 'All' || product.category === selectedCategory) &&
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get quantity from global cart
  const getQuantity = (productId: number) => {
    const cartItem = cart.find(item => item.product.id === productId);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <div className={styles.productsPage}>
      <div className={styles.hero}>
        <h1>Premium Groceries</h1>
        <p>12+ fresh items sourced daily from local farms</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.searchBox}>
          <Search size={20} />
          <input 
            type="text" 
            placeholder="Search apples, milk..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className={styles.filters}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${selectedCategory === cat ? styles.active : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {filteredProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            quantity={getQuantity(product.id)}
            onAdd={() => addToCart(product)}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className={styles.empty}>
          <p>No products found 😔</p>
        </div>
      )}
    </div>
  );
};

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, quantity, onAdd }) => (
  <div className={styles.card}>
    <div className={styles.imageBox}>
      <img src={product.image} alt={product.name} />
      <div className={styles.rating}>
        {'★'.repeat(Math.floor(product.rating))}{'★'.repeat(5 - Math.floor(product.rating)).replace(/★/g, '☆')}
        ({product.rating})
      </div>
      <button className={`${styles.addBtn} ${quantity > 0 ? styles.inCart : ''}`} onClick={onAdd}>
        {quantity > 0 ? `In Cart (${quantity})` : 'Add to Cart'}
      </button>
    </div>
    <div className={styles.info}>
      <h3>{product.name}</h3>
      <span className={styles.category}>{product.category}</span>
      <div className={styles.price}>₦{product.price.toFixed(2)}</div>
    </div>
  </div>
);

export default Products;