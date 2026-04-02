// src/components/ProductShowcase/ProductGrid.tsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './ProductGrid.module.css';

// Extended product data with random heights
const allProducts = [
  // Evening Gowns - Tall images (human models)
  {
    id: 1,
    name: 'Midnight Sapphire Gown',
    designer: 'Eleanor Vane',
    price: 2890,
    originalPrice: 3450,
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Limited Edition',
    category: 'evening',
    type: 'model' // Tall image with human model
  },
  {
    id: 8,
    name: 'Ivory Lace Maxi Dress',
    designer: 'Seraphina Chen',
    price: 3250,
    originalPrice: 3800,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Limited',
    category: 'evening',
    type: 'model'
  },
  {
    id: 101,
    name: 'Scarlet Velvet Gown',
    designer: 'Victoria Black',
    price: 2950,
    originalPrice: 3600,
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'New',
    category: 'evening',
    type: 'model'
  },
  {
    id: 102,
    name: 'Emerald Dream Dress',
    designer: 'Isabella Rossi',
    price: 2750,
    originalPrice: 3300,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Best Seller',
    category: 'evening',
    type: 'model'
  },
  
  // Cocktail Dresses - Tall images (human models)
  {
    id: 2,
    name: 'Rose Gold Cocktail Dress',
    designer: 'Isabella Rossi',
    price: 1890,
    originalPrice: 2450,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'New Arrival',
    category: 'cocktail',
    type: 'model'
  },
  {
    id: 6,
    name: 'Silk Peony Dress',
    designer: 'Flora Beaumont',
    price: 2100,
    originalPrice: 2600,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Exclusive',
    category: 'cocktail',
    type: 'model'
  },
  {
    id: 103,
    name: 'Cobalt Blue Mini',
    designer: 'Celine Dubois',
    price: 1650,
    originalPrice: 2100,
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: '-20%',
    category: 'cocktail',
    type: 'model'
  },
  
  // Day Wear - Mixed heights (some models, some flat lays)
  {
    id: 4,
    name: 'Emerald Velvet Blazer',
    designer: 'Victoria Hayes',
    price: 1650,
    originalPrice: 1950,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Best Seller',
    category: 'daywear',
    type: 'model'
  },
  {
    id: 104,
    name: 'Cashmere Sweater Set',
    designer: 'Aurora James',
    price: 890,
    originalPrice: 1200,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Sale',
    category: 'daywear',
    type: 'flatlay' // Compact image
  },
  {
    id: 105,
    name: 'Tailored Trousers',
    designer: 'Eleanor Vane',
    price: 750,
    originalPrice: 950,
    image: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'New',
    category: 'daywear',
    type: 'flatlay'
  },
  
  // Accessories - Compact images
  {
    id: 5,
    name: 'Diamond Mesh Bag',
    designer: 'Aurora James',
    price: 890,
    originalPrice: 1200,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Sale',
    category: 'accessories',
    type: 'compact'
  },
  {
    id: 7,
    name: 'Crystal Embellished Heels',
    designer: 'Luna Pierce',
    price: 750,
    originalPrice: 950,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'New',
    category: 'accessories',
    type: 'compact'
  },
  {
    id: 9,
    name: 'Gold Statement Necklace',
    designer: 'Ophelia Grace',
    price: 450,
    originalPrice: 650,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Sale',
    category: 'accessories',
    type: 'compact'
  },
  {
    id: 106,
    name: 'Leather Crossbody',
    designer: 'Victoria Hayes',
    price: 1200,
    originalPrice: 1500,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Exclusive',
    category: 'accessories',
    type: 'compact'
  },
  {
    id: 107,
    name: 'Silk Scarf Collection',
    designer: 'Flora Beaumont',
    price: 350,
    originalPrice: 450,
    image: 'https://images.unsplash.com/photo-1584030373081-f37b7b5fa5d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'New',
    category: 'accessories',
    type: 'flatlay'
  },
  
  // Additional mixed items
  {
    id: 108,
    name: 'Summer Linen Dress',
    designer: 'Celine Dubois',
    price: 980,
    originalPrice: 1250,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Seasonal',
    category: 'daywear',
    type: 'model'
  },
  {
    id: 109,
    name: 'Pearl Earrings',
    designer: 'Ophelia Grace',
    price: 280,
    originalPrice: 350,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Sale',
    category: 'accessories',
    type: 'compact'
  }
];

interface ProductGridProps {
  category: string;
  viewMode: 'grid' | 'list';
  sortBy: string;
}

const ProductGrid: React.FC<ProductGridProps> = ({ category, viewMode, sortBy }) => {
  const [products, setProducts] = useState(allProducts);
  const [loading, setLoading] = useState(false);

  // Filter products based on category
  useEffect(() => {
    setLoading(true);
    
    // Simulate loading
    setTimeout(() => {
      let filtered = allProducts;
      
      if (category !== 'all') {
        filtered = allProducts.filter(p => p.category === category);
      }
      
      // Sort products
      switch (sortBy) {
        case 'price-low':
          filtered = [...filtered].sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          filtered = [...filtered].sort((a, b) => b.price - a.price);
          break;
        case 'newest':
          filtered = [...filtered].sort((a, b) => b.id - a.id);
          break;
        default:
          // Keep original order but randomize slightly for visual interest
          filtered = [...filtered].sort(() => Math.random() - 0.3);
      }
      
      setProducts(filtered);
      setLoading(false);
    }, 300);
  }, [category, sortBy]);

  // Animation variants
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  if (loading) {
    return (
      <div className={styles.loadingState}>
        <div className={styles.loadingSpinner}></div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <motion.div 
        className={styles.emptyState}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.emptyStateContent}>
          <i className="bi bi-search"></i>
          <h3 className="font-serif">No Products Found</h3>
          <p className="font-light">Try adjusting your filters or explore other categories</p>
          <button className={styles.resetButton}>
            Reset Filters
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className={viewMode === 'grid' ? styles.grid : styles.list}>
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          className={`${styles.productCard} ${styles[product.type]}`}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: index * 0.05 }}
          whileHover={{ 
            y: -10,
            transition: { duration: 0.2 }
          }}
        >
          <div className={styles.productImageWrapper}>
            <img 
              src={product.image} 
              alt={product.name} 
              className={styles.productImage}
              loading="lazy"
            />
            {product.badge && (
              <span className={styles.productBadge}>{product.badge}</span>
            )}
          </div>
          <div className={styles.productContent}>
            <h3 className="font-serif">{product.name}</h3>
            <p className={styles.designer}>by {product.designer}</p>
            <div className={styles.productFooter}>
              <div>
                <span className={styles.price}>
                  Ugx{product.price}
                  {product.originalPrice > product.price && (
                    <small className={styles.originalPrice}>
                      Ugx{product.originalPrice}
                    </small>
                  )}
                </span>
              </div>
              <button className={`${styles.addToCart} icon-5d`}>
                <i className="bi-bag-plus"></i>
              </button>
            </div>
          </div>
          <div className={styles.cardGlow}></div>
        </motion.div>
      ))}
      
      {/* Results count */}
      <div className={styles.resultsCount}>
        <div className={styles.resultsLine}></div>
        <span className="font-serif">Showing {products.length} of {allProducts.length} pieces</span>
      </div>
    </div>
  );
};

export default ProductGrid;