// src/components/ProductShowcase/ProductCard.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext'; // Add this import
import styles from './ProductShowcase.module.css';

interface ProductCardProps {
  product: any;
  viewMode?: 'grid' | 'list';
  isWishlisted: boolean;
  onToggleWishlist: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  viewMode = 'grid',
  isWishlisted,
  onToggleWishlist
}) => {

  const [currentImage, setCurrentImage] = useState(product.image);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [showNotification, setShowNotification] = useState(false); // For feedback
  
  // Get cart functions
  const { addToCart } = useCart();

  // Handle add to cart
  const handleAddToCart = () => {
    // Check if size is required but not selected
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      alert('Please select a size');
      return;
    }
    
    // Check if color is required but not selected
    if (product.colors && product.colors.length > 0 && !selectedColor) {
      alert('Please select a color');
      return;
    }

    // Add to cart
    addToCart(product, 1, selectedSize, selectedColor);
    
    // Show feedback
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  // Handle mouse move for 5D glow effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--x', `${x}%`);
    e.currentTarget.style.setProperty('--y', `${y}%`);
  };

  return (
    <motion.div
      className={`${styles.productCard} ${styles[viewMode]} card-5d`}
     
      onMouseMove={handleMouseMove}
      whileHover={{ y: viewMode === 'grid' ? -10 : -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className={styles.productImageWrapper}>
        <img 
          src={currentImage} 
          alt={product.name}
          className={styles.productImage}
          onMouseEnter={() => setCurrentImage(product.hoverImage || product.image)}
          onMouseLeave={() => setCurrentImage(product.image)}
        />
        
        {/* Premium Badge */}
        {product.badge && (
          <span className={`${styles.productBadge} font-serif`}>
            {product.badge}
          </span>
        )}

        {/* Wishlist Button with 5D Icon */}
        <button 
          className={`${styles.wishlistButton} icon-5d`}
          onClick={onToggleWishlist}
          aria-label="Add to wishlist"
        >
          <i className={`bi ${isWishlisted ? 'bi-heart-fill' : 'bi-heart'}`}></i>
        </button>

        {/* Quick View Button */}
        <button className={`${styles.quickViewButton} icon-5d`}>
          <i className="bi-eye"></i>
        </button>

        {/* Added to Cart Notification */}
        {showNotification && (
          <div className={styles.addedNotification}>
            <i className="bi bi-check-circle"></i>
            Added to cart!
          </div>
        )}
      </div>

      <div className={styles.productContent}>
        {/* Designer Name - Premium */}
        <span className={`${styles.designer} font-serif`}>
          by {product.designer}
        </span>
        
        {/* Product Name */}
        <h3 className="font-display">{product.name}</h3>

        {/* Rating - Hide in list view? Optional */}
        {viewMode === 'grid' && (
          <div className={styles.rating}>
            {[...Array(5)].map((_, i) => (
              <i 
                key={i} 
                className={`bi bi-star-fill ${i < product.rating ? styles.starFilled : ''}`}
              ></i>
            ))}
            <span className={styles.reviewCount}>({product.reviews})</span>
          </div>
        )}

        {/* Color Options */}
        {product.colors && (
          <div className={styles.colorOptions}>
            {product.colors.map((color: string) => (
              <button
                key={color}
                className={`${styles.colorDot} ${selectedColor === color ? styles.active : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
                aria-label={`Select color ${color}`}
              />
            ))}
          </div>
        )}

        {/* Size Options */}
        {product.sizes && (
          <div className={styles.sizeOptions}>
            {product.sizes.map((size: string) => (
              <button
                key={size}
                className={`${styles.sizeButton} ${selectedSize === size ? styles.active : ''}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        )}

        <div className={styles.productFooter}>
          <div>
            <span className={styles.price}>Ugx {product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className={styles.originalPrice}>Ugx {product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          
          <button 
            className={`${styles.addToCart} icon-5d`}
            onClick={handleAddToCart}
            aria-label="Add to cart"
          >
            <i className="bi-bag-plus"></i>
          </button>
        </div>
      </div>

      {/* 5D Card Glow Effect */}
      <div className="card-glow"></div>
    </motion.div>
  );
};

export default ProductCard;