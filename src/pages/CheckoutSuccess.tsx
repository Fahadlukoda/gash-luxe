// pages/CheckoutSuccess.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './CheckoutSuccess.module.css';

const CheckoutSuccess: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderNumber, email } = location.state || {};

  return (
    <div className={styles.success}>
      <div className="container">
        <motion.div 
          className={styles.successCard}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.successIcon}>
            <i className="bi bi-check-circle-fill"></i>
          </div>
          
          <h1>Thank You for Your Purchase!</h1>
          <p className={styles.orderNumber}>Order #{orderNumber}</p>
          
          <div className={styles.confirmationMessage}>
            <p>We've sent a confirmation email to:</p>
            <strong>{email}</strong>
          </div>

          <div className={styles.nextSteps}>
            <h3>What's Next?</h3>
            <ul>
              <li>
                <i className="bi bi-envelope"></i>
                <span>You'll receive an order confirmation email shortly</span>
              </li>
              <li>
                <i className="bi bi-truck"></i>
                <span>We'll notify you when your order ships</span>
              </li>
              <li>
                <i className="bi bi-box"></i>
                <span>Your items will be delivered within 3-5 business days</span>
              </li>
            </ul>
          </div>

          <div className={styles.actions}>
            <button 
              className={styles.trackBtn}
              onClick={() => navigate('/account?tab=orders')}
            >
              Track Order
            </button>
            <button 
              className={styles.continueBtn}
              onClick={() => navigate('/collections')}
            >
              Continue Shopping
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CheckoutSuccess;