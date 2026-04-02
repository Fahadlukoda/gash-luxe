// components/ComparisonTool/ComparisonTool.tsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './ComparisonTool.module.css';

interface ComparisonToolProps {
  isOpen: boolean;
  onClose: () => void;
  products: any[];
  onRemoveFromCompare: (id: number) => void;
  formatUGX: (amount: number) => string;
}

const ComparisonTool: React.FC<ComparisonToolProps> = ({
  isOpen,
  onClose,
  products,
  onRemoveFromCompare,
  formatUGX
}) => {
  if (products.length === 0) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div 
            className={styles.modal}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
          >
            <div className={styles.header}>
              <h2>
                <i className="bi bi-files"></i>
                Compare Products
              </h2>
              <button className={styles.closeBtn} onClick={onClose}>
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className={styles.comparisonGrid}>
              {/* Feature Labels */}
              <div className={styles.featureLabels}>
                <div className={styles.featureLabel}>Product</div>
                <div className={styles.featureLabel}>Price</div>
                <div className={styles.featureLabel}>Rating</div>
                <div className={styles.featureLabel}>Material</div>
                <div className={styles.featureLabel}>Craftsmanship</div>
                <div className={styles.featureLabel}>Delivery</div>
                <div className={styles.featureLabel}>Sustainability</div>
                <div className={styles.featureLabel}>Colors</div>
                <div className={styles.featureLabel}>Sizes</div>
                <div className={styles.featureLabel}>Actions</div>
              </div>

              {/* Product Columns */}
              {products.map(product => (
                <div key={product.id} className={styles.productColumn}>
                  <div className={styles.productFeature}>
                    <img src={product.image} alt={product.name} className={styles.productImage} />
                    <div>
                      <h3>{product.name}</h3>
                      <p>by {product.designer}</p>
                    </div>
                  </div>
                  <div className={styles.productFeature}>
                    <span className={styles.price}>{formatUGX(product.price)}</span>
                    {product.originalPrice && (
                      <span className={styles.originalPrice}>{formatUGX(product.originalPrice)}</span>
                    )}
                  </div>
                  <div className={styles.productFeature}>
                    <div className={styles.rating}>
                      <span>{product.rating}</span>
                      <i className="bi bi-star-fill"></i>
                    </div>
                    <span>({product.reviews})</span>
                  </div>
                  <div className={styles.productFeature}>{product.material}</div>
                  <div className={styles.productFeature}>{product.craftsmanship}</div>
                  <div className={styles.productFeature}>
                    <i className="bi bi-truck"></i>
                    {product.deliveryTime}
                  </div>
                  <div className={styles.productFeature}>
                    <i className="bi bi-tree"></i>
                    {product.sustainability}
                  </div>
                  <div className={styles.productFeature}>
                    <div className={styles.colorDots}>
                      {product.colors?.map((color: string) => (
                        <span 
                          key={color} 
                          className={styles.colorDot}
                          style={{ backgroundColor: color }}
                        ></span>
                      ))}
                    </div>
                  </div>
                  <div className={styles.productFeature}>
                    <div className={styles.sizeList}>
                      {product.sizes?.join(', ')}
                    </div>
                  </div>
                  <div className={styles.productFeature}>
                    <motion.button 
                      className={styles.removeBtn}
                      onClick={() => onRemoveFromCompare(product.id)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title="Remove from comparison"
                    >
                      <i className="bi bi-trash"></i>
                    </motion.button>
                    <motion.button 
                      className={styles.addToCartBtn}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <i className="bi bi-bag-plus"></i>
                    </motion.button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ComparisonTool;