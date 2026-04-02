// src/components/ProductShowcase/ProductShowcase.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductGrid from './ProductGrid';
import styles from './ProductShowcase.module.css';

// Category tabs with premium styling - Pink & Gold Theme
const categories = [
  { id: 'all', name: 'All', icon: 'bi-grid' },
  { id: 'evening', name: 'Evening Gowns', icon: 'bi-gem' },
  { id: 'cocktail', name: 'Cocktail Dresses', icon: 'bi-cup-straw' },
  { id: 'daywear', name: 'Day Wear', icon: 'bi-sun' },
  { id: 'accessories', name: 'Accessories', icon: 'bi-handbag' },
  { id: 'new', name: 'New Arrivals', icon: 'bi-stars', badge: 'Hot' },
  { id: 'sale', name: 'Sale', icon: 'bi-tag', badge: '-30%' },
];

const ProductShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');

  // Animation variants - Pink & Gold style
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <section className={styles.showcase}>
      <div className="container">
        {/* Section Header - Pink & Gold Theme */}
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.headerLeft}>
            <span className={`${styles.sectionBadge} font-serif`}>
              CURATED COLLECTION
            </span>
            <h2 className={`${styles.sectionTitle} font-display`}>
              Luxury <span className={styles.titleHighlight}>Edit</span>
            </h2>
            <div className={styles.sectionDivider}></div>
            <p className={`${styles.sectionSubtitle} font-light`}>
              Discover our handpicked selection of exclusive pieces, 
              each telling a unique story of craftsmanship and elegance.
            </p>
          </div>
          
          <div className={styles.headerRight}>
            {/* View Mode Toggle with 5D Icons */}
            <div className={styles.viewToggle}>
              <motion.button
                className={`${styles.viewButton} icon-5d ${viewMode === 'grid' ? styles.active : ''}`}
                onClick={() => setViewMode('grid')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className="bi-grid-3x3-gap-fill"></i>
              </motion.button>
              <motion.button
                className={`${styles.viewButton} icon-5d ${viewMode === 'list' ? styles.active : ''}`}
                onClick={() => setViewMode('list')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className="bi-list-ul"></i>
              </motion.button>
            </div>
            
            {/* Premium Sort Dropdown */}
            <div className={styles.sortDropdown}>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.sortSelect}
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
              <i className="bi-chevron-down"></i>
            </div>
          </div>
        </motion.div>

        {/* Premium Category Tabs with 5D Effects */}
        <motion.div 
          className={styles.categories}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              className={`${styles.categoryTab} ${activeCategory === category.id ? styles.active : ''}`}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <i className={`${category.icon} me-2`}></i>
              <span className="font-light">{category.name}</span>
              {category.badge && (
                <span className={styles.categoryBadge}>{category.badge}</span>
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Product Grid with 5D Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={activeCategory}
        >
          <ProductGrid 
            category={activeCategory} 
            viewMode={viewMode}
            sortBy={sortBy}
          />
        </motion.div>

        {/* Premium Load More Button */}
        <motion.div 
          className={styles.loadMore}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            className={styles.loadMoreButton}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Load More
            <i className="bi-arrow-repeat ms-2"></i>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductShowcase;