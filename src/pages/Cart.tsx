import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, Package, CheckCircle } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import styles from '../styles/Cart.module.css';

const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, total, cartCount } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    // Success animation + clear cart + redirect
    clearCart();
    alert(`✅ Order Placed Successfully!\nTotal: ₦${total.toFixed(2)}\nThank you for shopping with FreshMart!`);
    navigate('/products');
  };

  if (cart.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <Package size={80} />
        <h2>Your Cart is Empty</h2>
        <p>Start shopping for fresh groceries!</p>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      <div className={styles.header}>
        <h1>Shopping Cart</h1>
        <span className={styles.itemCount}>{cartCount} items</span>
      </div>

      <div className={styles.items}>
        {cart.map(item => (
          <CartItemRow 
            key={item.product.id}
            item={item}
            onUpdate={(qty) => updateQuantity(item.product.id, qty)}
          />
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.total}>
          <span>Subtotal:</span>
          <strong>₦{total.toFixed(2)}</strong>
        </div>
        <button className={styles.checkout} onClick={handleCheckout}>
          <CheckCircle size={24} /> Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

interface CartItemRowProps {
  item: any; // CartItem from context
  onUpdate: (qty: number) => void;
}

const CartItemRow: React.FC<CartItemRowProps> = ({ item, onUpdate }) => (
  <div className={styles.row}>
    <img src={item.product.image} alt={item.product.name} className={styles.image} />
    
    <div className={styles.details}>
      <h3>{item.product.name}</h3>
      <span className={styles.price}>₦{item.product.price.toFixed(2)} each</span>
    </div>
    
    <div className={styles.quantity}>
      <button onClick={() => onUpdate(item.quantity - 1)} className={styles.qtyBtn}>
        <Minus size={16} />
      </button>
      <span>{item.quantity}</span>
      <button onClick={() => onUpdate(item.quantity + 1)} className={styles.qtyBtn}>
        <Plus size={16} />
      </button>
    </div>
    
    <div className={styles.subtotal}>₦{(item.product.price * item.quantity).toFixed(2)}</div>
    
    <button className={styles.remove} onClick={() => onUpdate(0)}>
      <Trash2 size={20} />
    </button>
  </div>
);

export default Cart;