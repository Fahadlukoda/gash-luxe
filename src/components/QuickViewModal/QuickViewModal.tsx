// components/QuickViewModal/QuickViewModal.tsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './QuickViewModal.module.css';

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: any;
  onAddToWishlist: (id: number) => void;
  isWishlisted: boolean;
  formatUGX?: (amount: number) => string; // Add optional formatUGX prop
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({
  isOpen,
  onClose,
  product,
  onAddToWishlist,
  isWishlisted,
  formatUGX: externalFormatUGX // Rename to avoid conflict with internal function
}) => {
  if (!product) return null;

  // Use external formatUGX if provided, otherwise use internal
  const formatUGX = externalFormatUGX || ((amount: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  });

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
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25 }}
          >
            <button className={styles.closeBtn} onClick={onClose}>
              <i className="bi bi-x-lg"></i>
            </button>

            <div className={styles.modalContent}>
              {/* Image Gallery */}
              <div className={styles.imageGallery}>
                <div className={styles.mainImage}>
                  <img src={product.image} alt={product.name} />
                </div>
                <div className={styles.thumbnailGrid}>
                  <img src={product.image} alt={product.name} />
                  <img src={product.hoverImage} alt={product.name} />
                  <img src={product.image} alt={product.name} />
                  <img src={product.hoverImage} alt={product.name} />
                </div>
              </div>

              {/* Product Details */}
              <div className={styles.details}>
                <div className={styles.badgeSection}>
                  {product.badge && (
                    <span className={styles.badge}>{product.badge}</span>
                  )}
                  {product.isExclusive && (
                    <span className={styles.exclusiveBadge}>
                      <i className="bi bi-diamond"></i>
                      Exclusive
                    </span>
                  )}
                </div>

                <h2 className={styles.productName}>{product.name}</h2>
                <p className={styles.designer}>by {product.designer}</p>

                <div className={styles.rating}>
                  <div className={styles.stars}>
                    {[...Array(5)].map((_, i) => (
                      <i 
                        key={i} 
                        className={`bi ${i < Math.floor(product.rating) ? 'bi-star-fill' : 'bi-star'}`}
                        style={{ color: i < Math.floor(product.rating) ? '#ffd700' : '#ddd' }}
                      ></i>
                    ))}
                  </div>
                  <span>({product.reviews} reviews)</span>
                </div>

                <div className={styles.price}>
                  <span className={styles.currentPrice}>{formatUGX(product.price)}</span>
                  {product.originalPrice && (
                    <span className={styles.originalPrice}>{formatUGX(product.originalPrice)}</span>
                  )}
                </div>

                <div className={styles.availability}>
                  <span className={`${styles.stock} ${product.inStock ? styles.inStock : styles.outOfStock}`}>
                    {product.inStock ? `In Stock (${product.stockCount} available)` : 'Out of Stock'}
                  </span>
                  <span className={styles.delivery}>
                    <i className="bi bi-truck"></i>
                    Delivery in {product.deliveryTime}
                  </span>
                </div>

                {/* Color Selection */}
                <div className={styles.optionSection}>
                  <h4>Colors</h4>
                  <div className={styles.colorOptions}>
                    {product.colors?.map((color: string) => (
                      <button
                        key={color}
                        className={styles.colorOption}
                        style={{ backgroundColor: color }}
                      ></button>
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div className={styles.optionSection}>
                  <div className={styles.sizeHeader}>
                    <h4>Sizes</h4>
                    <button 
                      className={styles.sizeGuideBtn}
                      onClick={() => {
                        onClose();
                        // Open size guide modal
                      }}
                    >
                      <i className="bi bi-rulers"></i>
                      Size Guide
                    </button>
                  </div>
                  <div className={styles.sizeOptions}>
                    {product.sizes?.map((size: string) => (
                      <button key={size} className={styles.sizeOption}>
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div className={styles.features}>
                  <h4>Key Features</h4>
                  <div className={styles.featureGrid}>
                    <div className={styles.feature}>
                      <i className="bi bi-tag"></i>
                      <span>{product.occasion}</span>
                    </div>
                    <div className={styles.feature}>
                      <i className="bi bi-calendar"></i>
                      <span>{product.season}</span>
                    </div>
                    <div className={styles.feature}>
                      <i className="bi bi-droplet"></i>
                      <span>{product.material}</span>
                    </div>
                    <div className={styles.feature}>
                      <i className="bi bi-scissors"></i>
                      <span>{product.craftsmanship}</span>
                    </div>
                    <div className={styles.feature}>
                      <i className="bi bi-tree"></i>
                      <span>{product.sustainability}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className={styles.actionButtons}>
                  <motion.button 
                    className={styles.addToCartBtn}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={!product.inStock}
                  >
                    <i className="bi bi-bag-plus"></i>
                    Add to Cart
                  </motion.button>
                  <motion.button 
                    className={`${styles.wishlistBtn} ${isWishlisted ? styles.active : ''}`}
                    onClick={() => onAddToWishlist(product.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <i className={`bi ${isWishlisted ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                    {isWishlisted ? 'Saved' : 'Save to Wishlist'}
                  </motion.button>
                </div>

                {/* Shipping Info */}
                <div className={styles.shippingInfo}>
                  <div className={styles.shippingItem}>
                    <i className="bi bi-shield-check"></i>
                    <span>Authenticity Guaranteed</span>
                  </div>
                  <div className={styles.shippingItem}>
                    <i className="bi bi-arrow-repeat"></i>
                    <span>7-Day Returns</span>
                  </div>
                  <div className={styles.shippingItem}>
                    <i className="bi bi-whatsapp"></i>
                    <span>WhatsApp Support</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;