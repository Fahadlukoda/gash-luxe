// pages/Cart.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import styles from './Cart.module.css';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Sample cart data
const initialCartItems = [
  {
    id: 1,
    name: 'Midnight Sapphire Gown',
    designer: 'Sheilah Gashumba',
    price: 2850000,
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    size: 'M',
    color: 'Sapphire Blue',
    quantity: 1,
    maxQuantity: 3,
    inStock: true
  },
  {
    id: 2,
    name: 'Crystal Heels',
    designer: 'GashLuxe Footwear',
    price: 750000,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    size: '38',
    color: 'Crystal/Silver',
    quantity: 1,
    maxQuantity: 5,
    inStock: true
  },
  {
    id: 3,
    name: 'Gold Statement Necklace',
    designer: 'GashLuxe Jewelry',
    price: 450000,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    size: 'ONE SIZE',
    color: 'Gold',
    quantity: 2,
    maxQuantity: 10,
    inStock: true
  }
];

// Shipping options
const shippingOptions = [
  { id: 'standard', name: 'Standard Shipping', time: '3-5 business days', price: 0 },
  { id: 'express', name: 'Express Shipping', time: '1-2 business days', price: 50000 },
  { id: 'pickup', name: 'Boutique Pickup', time: 'Ready in 24 hours', price: 0, note: 'Acacia Mall, Kampala' }
];

// Payment methods - Card only
const paymentMethods = [
  { id: 'visa', name: 'Visa', icon: 'bi-credit-card' },
  { id: 'mastercard', name: 'Mastercard', icon: 'bi-credit-card' },
  { id: 'amex', name: 'American Express', icon: 'bi-credit-card-2-front' }
];

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [selectedShipping, setSelectedShipping] = useState('standard');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = shippingOptions.find(opt => opt.id === selectedShipping)?.price || 0;
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = subtotal + shipping - discount;

  // Update quantity
  const updateQuantity = (id: number, newQuantity: number) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.min(newQuantity, item.maxQuantity) } : item
    ));
  };

  // Remove item
  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // Apply promo code
  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === 'GASH10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code');
    }
  };

  // Format currency
  const formatUGX = (amount: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Proceed to checkout
  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className={styles.cart}>
      {/* Header */}
      <section className={styles.header}>
        <div className="container">
          <motion.div 
            className={styles.headerContent}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className={styles.headerTitle}>
              Your <span className={styles.textGradient}>Shopping Cart</span>
            </h1>
            <p className={styles.headerDescription}>
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.mainSection}>
        <div className="container">
          {cartItems.length > 0 ? (
            <div className={styles.contentGrid}>
              {/* Cart Items */}
              <div className={styles.cartItems}>
                <motion.div 
                  className={styles.itemsHeader}
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                >
                  <h2>Cart Items</h2>
                  <button 
                    className={styles.clearCartBtn}
                    onClick={() => setCartItems([])}
                  >
                    Clear Cart
                  </button>
                </motion.div>

                <motion.div 
                  className={styles.itemsList}
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                >
                  <AnimatePresence>
                    {cartItems.map(item => (
                      <motion.div
                        key={item.id}
                        variants={fadeInUp}
                        exit={{ opacity: 0, x: -100 }}
                        className={styles.cartItem}
                      >
                        {/* Item Image */}
                        <div className={styles.itemImage}>
                          <img src={item.image} alt={item.name} />
                          {!item.inStock && (
                            <span className={styles.outOfStock}>Out of Stock</span>
                          )}
                        </div>

                        {/* Item Details */}
                        <div className={styles.itemDetails}>
                          <h3 className={styles.itemName}>{item.name}</h3>
                          <p className={styles.itemDesigner}>by {item.designer}</p>
                          
                          <div className={styles.itemAttributes}>
                            <span className={styles.itemSize}>
                              <i className="bi bi-rulers"></i>
                              Size: {item.size}
                            </span>
                            <span className={styles.itemColor}>
                              <span 
                                className={styles.colorDot} 
                                style={{ backgroundColor: item.color === 'Gold' ? '#ffd700' : '#4169e1' }}
                              ></span>
                              {item.color}
                            </span>
                          </div>

                          <div className={styles.itemPrice}>
                            {formatUGX(item.price)}
                          </div>
                        </div>

                        {/* Quantity & Actions */}
                        <div className={styles.itemActions}>
                          <div className={styles.quantityControl}>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className={styles.quantityBtn}
                            >
                              <i className="bi bi-dash"></i>
                            </button>
                            <span className={styles.quantity}>{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              disabled={item.quantity >= item.maxQuantity}
                              className={styles.quantityBtn}
                            >
                              <i className="bi bi-plus"></i>
                            </button>
                          </div>

                          <div className={styles.itemTotal}>
                            {formatUGX(item.price * item.quantity)}
                          </div>

                          <button 
                            className={styles.removeItem}
                            onClick={() => removeItem(item.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {/* Continue Shopping */}
                <motion.div 
                  className={styles.continueShopping}
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                >
                  <button 
                    className={styles.continueBtn}
                    onClick={() => navigate('/collections')}
                  >
                    <i className="bi bi-arrow-left"></i>
                    Continue Shopping
                  </button>
                </motion.div>
              </div>

              {/* Order Summary */}
              <div className={styles.orderSummary}>
                <motion.div 
                  className={styles.summaryCard}
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                >
                  <h2>Order Summary</h2>

                  {/* Promo Code */}
                  <div className={styles.promoSection}>
                    <h3>Have a promo code?</h3>
                    <div className={styles.promoInput}>
                      <input
                        type="text"
                        placeholder="Enter code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        disabled={promoApplied}
                      />
                      <button 
                        onClick={applyPromoCode}
                        disabled={promoApplied || !promoCode}
                        className={promoApplied ? styles.applied : ''}
                      >
                        {promoApplied ? 'Applied' : 'Apply'}
                      </button>
                    </div>
                    {promoError && <p className={styles.promoError}>{promoError}</p>}
                    {promoApplied && (
                      <p className={styles.promoSuccess}>
                        <i className="bi bi-check-circle"></i>
                        10% discount applied!
                      </p>
                    )}
                  </div>

                  {/* Shipping Options */}
                  <div className={styles.shippingSection}>
                    <h3>Shipping Method</h3>
                    {shippingOptions.map(option => (
                      <label key={option.id} className={styles.shippingOption}>
                        <input
                          type="radio"
                          name="shipping"
                          value={option.id}
                          checked={selectedShipping === option.id}
                          onChange={(e) => setSelectedShipping(e.target.value)}
                        />
                        <div className={styles.shippingInfo}>
                          <span className={styles.shippingName}>{option.name}</span>
                          <span className={styles.shippingTime}>{option.time}</span>
                          {option.note && (
                            <span className={styles.shippingNote}>{option.note}</span>
                          )}
                        </div>
                        <span className={styles.shippingPrice}>
                          {option.price === 0 ? 'Free' : formatUGX(option.price)}
                        </span>
                      </label>
                    ))}
                  </div>

                  {/* Price Breakdown */}
                  <div className={styles.priceBreakdown}>
                    <div className={styles.priceRow}>
                      <span>Subtotal</span>
                      <span>{formatUGX(subtotal)}</span>
                    </div>
                    <div className={styles.priceRow}>
                      <span>Shipping</span>
                      <span>{shipping === 0 ? 'Free' : formatUGX(shipping)}</span>
                    </div>
                    {promoApplied && (
                      <div className={`${styles.priceRow} ${styles.discount}`}>
                        <span>Discount (10%)</span>
                        <span>-{formatUGX(discount)}</span>
                      </div>
                    )}
                    <div className={`${styles.priceRow} ${styles.total}`}>
                      <span>Total</span>
                      <span>{formatUGX(total)}</span>
                    </div>
                  </div>

                  {/* Payment Notice - Card Only */}
                  <div className={styles.paymentNotice}>
                    <i className="bi bi-shield-check"></i>
                    <div>
                      <strong>Secure Payment</strong>
                      <p>We only accept card payments. All transactions are encrypted and secure.</p>
                    </div>
                  </div>

                  {/* Accepted Cards */}
                  <div className={styles.acceptedCards}>
                    {paymentMethods.map(method => (
                      <div key={method.id} className={styles.cardIcon}>
                        <i className={method.icon}></i>
                        <span>{method.name}</span>
                      </div>
                    ))}
                  </div>

                  {/* Checkout Button */}
                  <motion.button 
                    className={styles.checkoutBtn}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCheckout}
                    disabled={cartItems.length === 0}
                  >
                    Proceed to Checkout
                    <i className="bi bi-credit-card"></i>
                  </motion.button>

                  {/* Security Badges */}
                  <div className={styles.securityBadges}>
                    <span>
                      <i className="bi bi-lock"></i>
                      Secure SSL
                    </span>
                    <span>
                      <i className="bi bi-shield"></i>
                      100% Protected
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          ) : (
            /* Empty Cart State */
            <motion.div 
              className={styles.emptyCart}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className={styles.emptyCartIcon}>
                <i className="bi bi-bag-x"></i>
              </div>
              <h2>Your cart is empty</h2>
              <p>Looks like you haven't added anything to your cart yet.</p>
              <div className={styles.emptyCartActions}>
                <button 
                  className={styles.shopNowBtn}
                  onClick={() => navigate('/collections')}
                >
                  Shop Now
                  <i className="bi-arrow-right"></i>
                </button>
                <button 
                  className={styles.viewSaleBtn}
                  onClick={() => navigate('/sale')}
                >
                  View Sale
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* You May Also Like */}
      {cartItems.length > 0 && (
        <section className={styles.relatedSection}>
          <div className="container">
            <motion.div 
              className={styles.sectionHeader}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2>
                <i className="bi bi-star"></i>
                You May Also Like
              </h2>
              <p>Complete your look with these pieces</p>
            </motion.div>

            <motion.div 
              className={styles.relatedGrid}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[1, 2, 3, 4].map(i => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className={styles.relatedCard}
                  onClick={() => navigate(`/product/${i}`)}
                >
                  <img 
                    src={`https://images.unsplash.com/photo-${i === 1 ? '1539008835657-9e8e9680c956' : i === 2 ? '1572804013309-59a88b7e92f1' : i === 3 ? '1583391733956-6c78276477e3' : '1509631179647-0177331693ae'}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`} 
                    alt={`Related product ${i}`}
                  />
                  <div className={styles.relatedInfo}>
                    <h3>Evening Collection</h3>
                    <p>From {formatUGX(1850000)}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Cart;