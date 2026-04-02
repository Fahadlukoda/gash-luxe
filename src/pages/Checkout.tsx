// pages/Checkout.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './Checkout.module.css';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, getSubtotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  // Form state
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: 'Uganda'
  });

  const [cardInfo, setCardInfo] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });

  const subtotal = getSubtotal();
  const shipping = 50000; // Fixed shipping cost
  const total = subtotal + shipping;

  // Format currency
  const formatUGX = (amount: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  // Handle payment submission
  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      // Clear cart and redirect to success
      clearCart();
      navigate('/checkout/success', {
        state: {
          orderNumber: 'GASH-' + Date.now(),
          total: total,
          email: shippingInfo.email
        }
      });
    }, 2000);
  };

  return (
    <div className={styles.checkout}>
      {/* Header */}
      <section className={styles.header}>
        <div className="container">
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Checkout
          </motion.h1>
        </div>
      </section>

      <div className="container">
        <div className={styles.checkoutGrid}>
          {/* Checkout Steps */}
          <div className={styles.checkoutMain}>
            {/* Progress Bar */}
            <div className={styles.progressBar}>
              <div className={`${styles.progressStep} ${step >= 1 ? styles.active : ''} ${step > 1 ? styles.completed : ''}`}>
                <span className={styles.stepNumber}>1</span>
                <span className={styles.stepLabel}>Shipping</span>
              </div>
              <div className={`${styles.progressStep} ${step >= 2 ? styles.active : ''} ${step > 2 ? styles.completed : ''}`}>
                <span className={styles.stepNumber}>2</span>
                <span className={styles.stepLabel}>Payment</span>
              </div>
              <div className={`${styles.progressStep} ${step >= 3 ? styles.active : ''}`}>
                <span className={styles.stepNumber}>3</span>
                <span className={styles.stepLabel}>Review</span>
              </div>
            </div>

            {/* Step 1: Shipping Information */}
            {step === 1 && (
              <motion.div 
                className={styles.stepContent}
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
              >
                <h2>Shipping Information</h2>
                <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>First Name</label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.firstName}
                        onChange={(e) => setShippingInfo({...shippingInfo, firstName: e.target.value})}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Last Name</label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.lastName}
                        onChange={(e) => setShippingInfo({...shippingInfo, lastName: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Email</label>
                      <input
                        type="email"
                        required
                        value={shippingInfo.email}
                        onChange={(e) => setShippingInfo({...shippingInfo, email: e.target.value})}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Phone</label>
                      <input
                        type="tel"
                        required
                        placeholder="+256 XXX XXX XXX"
                        value={shippingInfo.phone}
                        onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Address</label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.address}
                      onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                    />
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>City</label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Country</label>
                      <input
                        type="text"
                        value="Uganda"
                        disabled
                        className={styles.disabledInput}
                      />
                    </div>
                  </div>

                  <div className={styles.formActions}>
                    <button 
                      type="button" 
                      className={styles.backBtn}
                      onClick={() => navigate('/cart')}
                    >
                      Back to Cart
                    </button>
                    <button type="submit" className={styles.continueBtn}>
                      Continue to Payment
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Step 2: Payment Information - Card Only */}
            {step === 2 && (
              <motion.div 
                className={styles.stepContent}
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
              >
                <h2>Payment Method</h2>
                
                {/* Card Only Notice */}
                <div className={styles.paymentNotice}>
                  <i className="bi bi-credit-card"></i>
                  <div>
                    <strong>Card Payment Only</strong>
                    <p>We accept Visa, Mastercard, and American Express</p>
                  </div>
                </div>

                {/* Card Payment Form */}
                <form onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
                  <div className={styles.cardIcons}>
                    <i className="bi bi-credit-card"></i>
                    <i className="bi bi-credit-card-2-front"></i>
                    <i className="bi bi-credit-card-2-back"></i>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Card Number</label>
                    <input
                      type="text"
                      required
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      value={cardInfo.cardNumber}
                      onChange={(e) => setCardInfo({
                        ...cardInfo, 
                        cardNumber: formatCardNumber(e.target.value)
                      })}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Cardholder Name</label>
                    <input
                      type="text"
                      required
                      placeholder="As shown on card"
                      value={cardInfo.cardName}
                      onChange={(e) => setCardInfo({...cardInfo, cardName: e.target.value})}
                    />
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Expiry Date</label>
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        maxLength={5}
                        value={cardInfo.expiry}
                        onChange={(e) => setCardInfo({...cardInfo, expiry: e.target.value})}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>CVV</label>
                      <input
                        type="password"
                        required
                        placeholder="123"
                        maxLength={3}
                        value={cardInfo.cvv}
                        onChange={(e) => setCardInfo({...cardInfo, cvv: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className={styles.secureBadge}>
                    <i className="bi bi-lock-fill"></i>
                    <span>Your payment info is secure and encrypted</span>
                  </div>

                  <div className={styles.formActions}>
                    <button 
                      type="button" 
                      className={styles.backBtn}
                      onClick={() => setStep(1)}
                    >
                      Back
                    </button>
                    <button type="submit" className={styles.continueBtn}>
                      Review Order
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Step 3: Review & Pay */}
            {step === 3 && (
              <motion.div 
                className={styles.stepContent}
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
              >
                <h2>Review Your Order</h2>

                {/* Shipping Summary */}
                <div className={styles.reviewSection}>
                  <h3>Shipping Address</h3>
                  <p>
                    {shippingInfo.firstName} {shippingInfo.lastName}<br />
                    {shippingInfo.address}<br />
                    {shippingInfo.city}, {shippingInfo.country}<br />
                    {shippingInfo.phone}<br />
                    {shippingInfo.email}
                  </p>
                  <button className={styles.editBtn} onClick={() => setStep(1)}>
                    Edit
                  </button>
                </div>

                {/* Payment Summary */}
                <div className={styles.reviewSection}>
                  <h3>Payment Method</h3>
                  <div className={styles.paymentSummary}>
                    <i className="bi bi-credit-card"></i>
                    <div>
                      <p>Card ending in {cardInfo.cardNumber.slice(-4)}</p>
                      <p>{cardInfo.cardName}</p>
                    </div>
                  </div>
                  <button className={styles.editBtn} onClick={() => setStep(2)}>
                    Edit
                  </button>
                </div>

                {/* Order Items */}
                <div className={styles.reviewSection}>
                  <h3>Order Items</h3>
                  <div className={styles.orderItems}>
                    {items.map(item => (
                      <div key={item.id} className={styles.orderItem}>
                        <div className={styles.itemInfo}>
                          <span className={styles.itemName}>{item.name}</span>
                          <span className={styles.itemQuantity}>x{item.quantity}</span>
                        </div>
                        <span className={styles.itemPrice}>{formatUGX(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Total */}
                <div className={styles.orderTotal}>
                  <div className={styles.totalRow}>
                    <span>Subtotal</span>
                    <span>{formatUGX(subtotal)}</span>
                  </div>
                  <div className={styles.totalRow}>
                    <span>Shipping</span>
                    <span>{formatUGX(shipping)}</span>
                  </div>
                  <div className={`${styles.totalRow} ${styles.grandTotal}`}>
                    <span>Total</span>
                    <span>{formatUGX(total)}</span>
                  </div>
                </div>

                {/* Pay Button */}
                <button 
                  className={styles.payBtn}
                  onClick={handlePayment}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <span className={styles.spinner}></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      Pay {formatUGX(total)}
                      <i className="bi bi-lock-fill"></i>
                    </>
                  )}
                </button>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className={styles.orderSummary}>
            <h3>Your Order</h3>
            <div className={styles.summaryItems}>
              {items.slice(0, 3).map(item => (
                <div key={item.id} className={styles.summaryItem}>
                  <img src={item.image} alt={item.name} />
                  <div className={styles.summaryItemInfo}>
                    <span className={styles.summaryItemName}>{item.name}</span>
                    <span className={styles.summaryItemQuantity}>x{item.quantity}</span>
                    <span className={styles.summaryItemPrice}>{formatUGX(item.price)}</span>
                  </div>
                </div>
              ))}
              {items.length > 3 && (
                <div className={styles.moreItems}>
                  +{items.length - 3} more items
                </div>
              )}
            </div>

            <div className={styles.summaryTotals}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>{formatUGX(subtotal)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span>{formatUGX(shipping)}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                <span>Total</span>
                <span>{formatUGX(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;