// src/context/ToastContext.tsx
import React, { createContext, useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './ToastContext.module.css';

interface Toast {
  id: number;
  type: 'success' | 'error' | 'info';
  message: string;
  productName?: string;
  productImage?: string;
}

interface ToastContextType {
  showToast: (message: string, type?: 'success' | 'error' | 'info', product?: any) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success', product?: any) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, message, productName: product?.name, productImage: product?.image }]);

    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      
      <div className={styles.toastContainer}>
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              className={`${styles.toast} ${styles[toast.type]}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: 'spring', damping: 25 }}
            >
              {toast.productImage && (
                <img src={toast.productImage} alt={toast.productName} className={styles.toastImage} />
              )}
              <div className={styles.toastContent}>
                <strong>{toast.productName || 'Cart Updated'}</strong>
                <p>{toast.message}</p>
              </div>
              <button onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}>
                <i className="bi bi-x"></i>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};