import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, Package, CheckCircle } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import styles from '../styles/Cart.module.css';

const Cart: React.FC = () => {
  const { cart, updateQuantity, clearCart, total, cartCount } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    clearCart();
    alert(`✅ Order successful!\nTotal: ₦${total.toFixed(2)}\nThank you!`);
    navigate('/products');
  };

  if (cart.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <Package size={80} />
        <h2>Your Cart is Empty</h2>
        <p>Add fresh items from our store!</p>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      <div className={styles.header}>
        <h1>Shopping Cart</h1>
        <span>{cartCount} items</span>
      </div>

      <div className={styles.items}>
        {cart.map((item) => (
          <div key={item.product.id} className={styles.item}>
            <img src={item.product.image} alt={item.product.name} />
            <div>
              <h3>{item.product.name}</h3>
              <span>₦{item.product.price.toFixed(2)}</span>
            </div>
            <div className={styles.quantity}>
              <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>
                <Minus />
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
                <Plus />
              </button>
            </div>
            <button 
              onClick={() => updateQuantity(item.product.id, 0)}
              className={styles.remove}
            >
              <Trash2 />
            </button>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <div>Total: <strong>₦{total.toFixed(2)}</strong></div>
        <button onClick={handleCheckout} className={styles.checkout}>
          <CheckCircle size={20} /> Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;