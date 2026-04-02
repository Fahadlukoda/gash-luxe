// pages/NewArrivals.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './NewArrivals.module.css';

// Import components
import FilterSidebar from '../components/FilterSidebar/FilterSidebar';
import QuickViewModal from '../components/QuickViewModal/QuickViewModal';
import SizeGuideModal from '../components/SizeGuideModal/SizeGuideModal';
import ComparisonTool from '../components/ComparisonTool/ComparisonTool';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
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

// Helper function to get random image from array
const getRandomImage = (images: string[]) => {
  return images[Math.floor(Math.random() * images.length)];
};

// Image arrays based on height categories (reusing from Collection)
const tallImages = [
  '/images/myboss19.jpeg', // gomesi
  '/images/myboss18.jpeg',
  '/images/myboss16.jpeg',
  '/images/myboss15.jpeg',
  '/images/myboss17.jpeg',
  '/images/myboss23.jpeg',
  '/images/story2.jpeg'    // Added story2.jpeg for tall images
];

const shortImages = [
  '/images/myboss11.jpeg',
  '/images/myboss12.jpeg',
  '/images/myboss13.jpeg',
  '/images/myboss4.jpeg',
  '/images/myboss14.jpeg',
  '/images/myboss22.jpeg',
  '/images/model1.png'     // Added model1.png for short images
];

// New arrivals data with local images
const newArrivalsData = [
  {
    id: 101,
    name: 'Blush Peony Gown',
    designer: 'Sheilah Gashumba',
    price: 2850000,
    originalPrice: 3150000,
    image: getRandomImage(tallImages),
    hoverImage: getRandomImage(tallImages),
    badge: 'Just In',
    category: 'evening',
    subcategory: 'gowns',
    date: '2024-03-05',
    isNew: true,
    colors: ['#ff1493', '#ffd700', '#000000'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.8,
    reviews: 12,
    inStock: true,
    stockCount: 5,
    deliveryTime: '2-3 days',
    isExclusive: true,
    season: 'Spring/Summer 2024',
    occasion: 'Wedding Guest',
    material: 'Silk Chiffon',
    craftsmanship: 'Hand-beaded',
    sustainability: 'Ethically sourced'
  },
  {
    id: 102,
    name: 'Gold Lame Blazer',
    designer: 'GashLuxe Couture',
    price: 1950000,
    originalPrice: 2250000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'Limited Edition',
    category: 'daywear',
    subcategory: 'blazers',
    date: '2024-03-05',
    isNew: true,
    colors: ['#ffd700', '#daa520'],
    sizes: ['S', 'M', 'L'],
    rating: 4.5,
    reviews: 8,
    inStock: true,
    stockCount: 3,
    deliveryTime: '1-2 days',
    isExclusive: true,
    season: 'Pre-Fall 2024',
    occasion: 'Power Meeting',
    material: 'Metallic Lame',
    craftsmanship: 'Italian tailoring',
    sustainability: 'Deadstock fabric'
  },
  {
    id: 103,
    name: 'Crystal Mesh Bag',
    designer: 'GashLuxe Accessories',
    price: 890000,
    originalPrice: 1100000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'New',
    category: 'accessories',
    subcategory: 'bags',
    date: '2024-03-05',
    isNew: true,
    colors: ['#ffd700', '#c0c0c0'],
    sizes: ['ONE SIZE'],
    rating: 5.0,
    reviews: 15,
    inStock: true,
    stockCount: 8,
    deliveryTime: '2-3 days',
    isExclusive: false,
    season: 'Resort 2024',
    occasion: 'Evening Event',
    material: 'Crystal mesh',
    craftsmanship: 'Hand-set crystals',
    sustainability: 'Responsibly sourced'
  },
  {
    id: 104,
    name: 'Modern Traditional Wear',
    designer: 'Sheilah Gashumba',
    price: 2950000,
    originalPrice: 3450000,
    image: '/images/myboss19.jpeg', 
    hoverImage: getRandomImage(tallImages),
    badge: 'Cultural Heritage',
    category: 'cultural',
    subcategory: 'traditional',
    date: '2024-03-12',
    isNew: true,
    colors: ['#ff1493', '#ffd700', '#800020'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 5.0,
    reviews: 20,
    inStock: true,
    stockCount: 4,
    deliveryTime: '5-7 days',
    isExclusive: true,
    season: 'Introduction Season',
    occasion: 'Traditional Ceremony',
    material: 'Silk & Cotton',
    craftsmanship: 'Hand-woven',
    sustainability: 'Supporting local artisans'
  },
  {
    id: 105,
    name: 'Pearl Embellished Heels',
    designer: 'GashLuxe Footwear',
    price: 750000,
    originalPrice: 890000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'Exclusive',
    category: 'accessories',
    subcategory: 'shoes',
    date: '2024-03-12',
    isNew: true,
    colors: ['#ffffff', '#ffd700'],
    sizes: ['36', '37', '38', '39', '40'],
    rating: 4.6,
    reviews: 6,
    inStock: true,
    stockCount: 7,
    deliveryTime: '2-3 days',
    isExclusive: false,
    season: 'Spring/Summer 2024',
    occasion: 'Cocktail Party',
    material: 'Satin & Pearl',
    craftsmanship: 'Hand-embellished',
    sustainability: 'Vegan leather'
  },
  {
    id: 106,
    name: 'Sapphire Cocktail Dress',
    designer: 'GashLuxe Couture',
    price: 2250000,
    originalPrice: 2550000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'New Arrival',
    category: 'cocktail',
    subcategory: 'dresses',
    date: '2024-03-12',
    isNew: true,
    colors: ['#4169e1', '#ff1493'],
    sizes: ['XS', 'S', 'M'],
    rating: 4.9,
    reviews: 10,
    inStock: true,
    stockCount: 6,
    deliveryTime: '2-3 days',
    isExclusive: false,
    season: 'Spring/Summer 2024',
    occasion: 'Cocktail Party',
    material: 'Sapphire silk',
    craftsmanship: 'French seams',
    sustainability: 'Low-impact dye'
  },
  {
    id: 107,
    name: 'Kente Print Blazer',
    designer: 'Sheilah Gashumba',
    price: 2250000,
    originalPrice: 2650000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'African Heritage',
    category: 'daywear',
    subcategory: 'blazers',
    date: '2024-03-19',
    isNew: true,
    colors: ['#ffd700', '#000000', '#008000'],
    sizes: ['S', 'M', 'L'],
    rating: 4.8,
    reviews: 11,
    inStock: true,
    stockCount: 4,
    deliveryTime: '3-4 days',
    isExclusive: true,
    season: 'Heritage Collection',
    occasion: 'Cultural Event',
    material: 'Handwoven Kente',
    craftsmanship: 'Traditional weaving',
    sustainability: 'Preserving heritage'
  },
  {
    id: 108,
    name: 'Gold Statement Necklace',
    designer: 'GashLuxe Jewelry',
    price: 450000,
    originalPrice: 590000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'New',
    category: 'accessories',
    subcategory: 'jewelry',
    date: '2024-03-19',
    isNew: true,
    colors: ['#ffd700'],
    sizes: ['ONE SIZE'],
    rating: 5.0,
    reviews: 18,
    inStock: true,
    stockCount: 12,
    deliveryTime: '1-2 days',
    isExclusive: false,
    season: 'Timeless',
    occasion: 'Any Occasion',
    material: 'Gold-plated',
    craftsmanship: 'Hand-finished',
    sustainability: 'Conflict-free'
  },
  {
    id: 109,
    name: 'Emerald Velvet Gown',
    designer: 'Sheilah Gashumba',
    price: 3250000,
    originalPrice: 3800000,
    image: getRandomImage(tallImages),
    hoverImage: getRandomImage(tallImages),
    badge: 'Limited Edition',
    category: 'evening',
    subcategory: 'gowns',
    date: '2024-03-19',
    isNew: true,
    colors: ['#008000', '#ffd700'],
    sizes: ['S', 'M'],
    rating: 4.9,
    reviews: 9,
    inStock: true,
    stockCount: 2,
    deliveryTime: '3-4 days',
    isExclusive: true,
    season: 'Winter 2024',
    occasion: 'Red Carpet',
    material: 'Italian Velvet',
    craftsmanship: 'Hand-draped',
    sustainability: 'Deadstock fabric'
  },
  {
    id: 110,
    name: 'Coral Resort Dress',
    designer: 'GashLuxe Resort',
    price: 1450000,
    originalPrice: 1750000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'New Season',
    category: 'daywear',
    subcategory: 'dresses',
    date: '2024-04-02',
    isNew: true,
    colors: ['#ff7f50', '#ffe5b4'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.5,
    reviews: 5,
    inStock: true,
    stockCount: 10,
    deliveryTime: '2-3 days',
    isExclusive: false,
    season: 'Resort 2024',
    occasion: 'Vacation',
    material: 'Linen blend',
    craftsmanship: 'Relaxed fit',
    sustainability: 'Organic cotton'
  },
  {
    id: 111,
    name: 'Diamond Weave Clutch',
    designer: 'GashLuxe Accessories',
    price: 420000,
    originalPrice: 480000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'Exclusive',
    category: 'accessories',
    subcategory: 'bags',
    date: '2024-04-02',
    isNew: true,
    colors: ['#ffffff', '#ffd700'],
    sizes: ['ONE SIZE'],
    rating: 4.9,
    reviews: 12,
    inStock: true,
    stockCount: 6,
    deliveryTime: '2-3 days',
    isExclusive: true,
    season: 'Evening Edit',
    occasion: 'Formal Event',
    material: 'Beaded mesh',
    craftsmanship: 'Hand-woven',
    sustainability: 'Artisan made'
  },
  {
    id: 112,
    name: 'Peach Silk Jumpsuit',
    designer: 'GashLuxe',
    price: 1650000,
    originalPrice: 1950000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'Just In',
    category: 'daywear',
    subcategory: 'jumpsuits',
    date: '2024-04-02',
    isNew: true,
    colors: ['#ffdab9', '#ffe5b4'],
    sizes: ['S', 'M', 'L'],
    rating: 4.6,
    reviews: 6,
    inStock: true,
    stockCount: 8,
    deliveryTime: '2-3 days',
    isExclusive: false,
    season: 'Spring/Summer 2024',
    occasion: 'Brunch',
    material: 'Silk charmeuse',
    craftsmanship: 'French seams',
    sustainability: 'Low-impact dye'
  }
];

// Categories for quick filter
const quickCategories = [
  { id: 'all', name: 'All New', icon: 'bi-stars', count: 112 },
  { id: 'evening', name: 'Evening', icon: 'bi-gem', count: 28 },
  { id: 'cocktail', name: 'Cocktail', icon: 'bi-cup-straw', count: 24 },
  { id: 'daywear', name: 'Day Wear', icon: 'bi-sun', count: 32 },
  { id: 'accessories', name: 'Accessories', icon: 'bi-handbag', count: 18 },
  { id: 'cultural', name: 'Cultural', icon: 'bi-tree', count: 10 }
];

// Seasons
const seasons = [
  { id: 'spring-summer', name: 'Spring/Summer 2024', count: 45 },
  { id: 'pre-fall', name: 'Pre-Fall 2024', count: 28 },
  { id: 'resort', name: 'Resort 2024', count: 22 },
  { id: 'heritage', name: 'Heritage Collection', count: 17 }
];

// Occasions
const occasions = [
  { id: 'wedding', name: 'Wedding Guest', icon: 'bi-heart', count: 24 },
  { id: 'red-carpet', name: 'Red Carpet', icon: 'bi-star', count: 18 },
  { id: 'cocktail', name: 'Cocktail Party', icon: 'bi-cup', count: 32 },
  { id: 'cultural', name: 'Cultural Events', icon: 'bi-people', count: 15 },
  { id: 'power-meeting', name: 'Power Meeting', icon: 'bi-briefcase', count: 12 },
  { id: 'vacation', name: 'Vacation', icon: 'bi-sun', count: 21 }
];

const NewArrivals: React.FC = () => {
  const [filteredProducts, setFilteredProducts] = useState(newArrivalsData);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [compareList, setCompareList] = useState<number[]>([]);
  const [displayCount, setDisplayCount] = useState(9);
  const [activeQuickCategory, setActiveQuickCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState<any[]>([]);

  // Load more products
  const loadMore = () => {
    setDisplayCount(prev => Math.min(prev + 6, filteredProducts.length));
  };

  // Sort products
  const sortProducts = (products: typeof newArrivalsData, method: string) => {
    switch(method) {
      case 'newest':
        return [...products].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      case 'price-low':
        return [...products].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...products].sort((a, b) => b.price - a.price);
      case 'popular':
        return [...products].sort((a, b) => b.reviews - a.reviews);
      case 'rating':
        return [...products].sort((a, b) => b.rating - a.rating);
      default:
        return products;
    }
  };

  // Handle filter change
  const handleFilterChange = (filters: any) => {
    let filtered = [...newArrivalsData];

    if (filters.categories?.length > 0) {
      filtered = filtered.filter(p => filters.categories.includes(p.category));
    }

    if (filters.priceRange) {
      filtered = filtered.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);
    }

    if (filters.designers?.length > 0) {
      filtered = filtered.filter(p => filters.designers.includes(p.designer.toLowerCase().replace(/\s+/g, '-')));
    }

    if (filters.sizes?.length > 0) {
      filtered = filtered.filter(p => p.sizes?.some(size => filters.sizes.includes(size)));
    }

    if (filters.colors?.length > 0) {
      filtered = filtered.filter(p => p.colors?.some(color => filters.colors.includes(color)));
    }

    if (filters.availability === 'in-stock') {
      filtered = filtered.filter(p => p.inStock);
    }

    if (filters.occasion) {
      filtered = filtered.filter(p => p.occasion === filters.occasion);
    }

    if (filters.season) {
      filtered = filtered.filter(p => p.season === filters.season);
    }

    filtered = sortProducts(filtered, sortBy);
    setFilteredProducts(filtered);
    setDisplayCount(9);
  };

  // Handle quick category change
  const handleQuickCategoryChange = (categoryId: string) => {
    setActiveQuickCategory(categoryId);
    let filtered = [...newArrivalsData];
    
    if (categoryId !== 'all') {
      filtered = filtered.filter(p => p.category === categoryId);
    }
    
    filtered = sortProducts(filtered, sortBy);
    setFilteredProducts(filtered);
    setDisplayCount(9);
  };

  // Handle sort change
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const method = e.target.value;
    setSortBy(method);
    setFilteredProducts(prev => sortProducts(prev, method));
  };

  // Toggle wishlist
  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Toggle compare
  const toggleCompare = (productId: number) => {
    setCompareList(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      if (prev.length >= 3) {
        alert('You can compare up to 3 items');
        return prev;
      }
      return [...prev, productId];
    });
  };

  // Handle quick view
  const handleQuickView = (product: any) => {
    setSelectedProduct(product);
    setQuickViewOpen(true);
    
    // Add to recently viewed
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 6);
    });
  };

  // Reset filters
  const resetFilters = () => {
    setFilteredProducts(newArrivalsData);
    setSortBy('newest');
    setActiveQuickCategory('all');
    setDisplayCount(9);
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

  return (
    <div className={styles.newArrivals}>
      {/* Hero Section with Live Counter */}
      <section className={styles.heroSection}>
        <div className="container">
          <motion.div 
            className={styles.heroContent}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className={styles.liveBadge}>
              <span className={styles.pulseDot}></span>
              <span>Live Updates</span>
              <span className={styles.liveCount}>12 new today</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className={styles.heroTitle}>
              New <span className={styles.textGradient}>Arrivals</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className={styles.heroDescription}>
              Fresh off the runway. Updated daily with exclusive pieces you won't find anywhere else.
            </motion.p>

            {/* Quick Stats Cards */}
            <motion.div variants={fadeInUp} className={styles.quickStats}>
              <div className={styles.statCard}>
                <i className="bi bi-calendar-check"></i>
                <div>
                  <span className={styles.statValue}>Daily Drops</span>
                  <span className={styles.statLabel}>New every morning</span>
                </div>
              </div>
              <div className={styles.statCard}>
                <i className="bi bi-truck"></i>
                <div>
                  <span className={styles.statValue}>Free Delivery</span>
                  <span className={styles.statLabel}>In Kampala</span>
                </div>
              </div>
              <div className={styles.statCard}>
                <i className="bi bi-arrow-repeat"></i>
                <div>
                  <span className={styles.statValue}>7-Day Returns</span>
                  <span className={styles.statLabel}>Hassle-free</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Navigation Pills */}
      <section className={styles.quickNavSection}>
        <div className="container">
          <motion.div 
            className={styles.quickNav}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {quickCategories.map(cat => (
              <motion.button
                key={cat.id}
                variants={fadeInUp}
                className={`${styles.quickNavPill} ${activeQuickCategory === cat.id ? styles.active : ''}`}
                onClick={() => handleQuickCategoryChange(cat.id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className={cat.icon}></i>
                <span>{cat.name}</span>
                <span className={styles.pillCount}>{cat.count}</span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.mainSection}>
        <div className="container">
          {/* Mobile Header */}
          <div className={styles.mobileHeader}>
            <motion.button 
              className={styles.mobileFilterBtn}
              onClick={() => setMobileFilterOpen(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <i className="bi bi-sliders2"></i>
              <span>Filter</span>
              {filteredProducts.length !== newArrivalsData.length && (
                <span className={styles.filterDot}></span>
              )}
            </motion.button>
            
            <div className={styles.mobileSort}>
              <i className="bi bi-arrow-down-up"></i>
              <select onChange={handleSortChange} value={sortBy}>
                <option value="newest">Newest</option>
                <option value="popular">Popular</option>
                <option value="price-low">Price: Low</option>
                <option value="price-high">Price: High</option>
              </select>
            </div>
          </div>

          <div className={styles.contentGrid}>
            {/* Filter Sidebar - Desktop */}
            <motion.div 
              className={styles.filterSidebar}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <FilterSidebar 
                onFilterChange={handleFilterChange} 
                isMobile={false}
              />
            </motion.div>

            {/* Mobile Filter Drawer */}
            <AnimatePresence>
              {mobileFilterOpen && (
                <motion.div 
                  className={styles.mobileFilterDrawer}
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'tween' }}
                >
                  <FilterSidebar 
                    onFilterChange={handleFilterChange}
                    isMobile={true}
                    onClose={() => setMobileFilterOpen(false)}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Products Area */}
            <div className={styles.productsArea}>
              {/* Toolbar */}
              <motion.div 
                className={styles.toolbar}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className={styles.toolbarLeft}>
                  <div className={styles.resultsInfo}>
                    <i className="bi bi-grid"></i>
                    <span>
                      Showing <strong>{Math.min(displayCount, filteredProducts.length)}</strong> of{' '}
                      <strong>{filteredProducts.length}</strong> pieces
                    </span>
                  </div>
                  
                  {/* Compare Indicator */}
                  {compareList.length > 0 && (
                    <motion.button 
                      className={styles.compareIndicator}
                      onClick={() => setComparisonOpen(true)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <i className="bi bi-files"></i>
                      <span>Compare {compareList.length} items</span>
                    </motion.button>
                  )}
                </div>
                
                <div className={styles.toolbarRight}>
                  {/* View Mode Toggle */}
                  <div className={styles.viewToggle}>
                    <motion.button
                      className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.active : ''}`}
                      onClick={() => setViewMode('grid')}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <i className="bi-grid-3x3-gap-fill"></i>
                    </motion.button>
                    <motion.button
                      className={`${styles.viewBtn} ${viewMode === 'list' ? styles.active : ''}`}
                      onClick={() => setViewMode('list')}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <i className="bi-list-ul"></i>
                    </motion.button>
                  </div>

                  {/* Sort Dropdown */}
                  <div className={styles.sortDropdown}>
                    <i className="bi bi-arrow-down-up"></i>
                    <select value={sortBy} onChange={handleSortChange}>
                      <option value="newest">Newest First</option>
                      <option value="popular">Most Popular</option>
                      <option value="rating">Highest Rated</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                    </select>
                  </div>
                </div>
              </motion.div>

              {/* Products Grid */}
              <motion.div 
                className={`${styles.productsGrid} ${viewMode === 'list' ? styles.listView : ''}`}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                <AnimatePresence mode="wait">
                  {filteredProducts.slice(0, displayCount).map((product) => (
                    <motion.div
                      key={product.id}
                      variants={fadeInUp}
                      layout
                      className={styles.productCardWrapper}
                    >
                      <div className={`${styles.productCard} card-5d`}>
                        {/* Image Section */}
                        <div className={styles.productImageSection}>
                          <div className={styles.imageCarousel}>
                            <img 
                              src={product.image} 
                              alt={product.name}
                              className={styles.productImage}
                            />
                            <img 
                              src={product.hoverImage} 
                              alt={product.name}
                              className={styles.productHoverImage}
                            />
                          </div>

                          {/* Badges */}
                          <div className={styles.badgeContainer}>
                            {product.badge && (
                              <span className={`${styles.badge} ${styles[product.badge.toLowerCase().replace(/\s+/g, '')]}`}>
                                {product.badge}
                              </span>
                            )}
                            {product.isExclusive && (
                              <span className={styles.exclusiveBadge}>
                                <i className="bi bi-diamond"></i>
                                Exclusive
                              </span>
                            )}
                            {!product.inStock && (
                              <span className={styles.soldOutBadge}>Sold Out</span>
                            )}
                          </div>

                          {/* Action Buttons */}
                          <div className={styles.actionButtons}>
                            <motion.button
                              className={`${styles.actionBtn} ${wishlist.includes(product.id) ? styles.active : ''}`}
                              onClick={() => toggleWishlist(product.id)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              title="Add to wishlist"
                            >
                              <i className={`bi ${wishlist.includes(product.id) ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                            </motion.button>
                            <motion.button
                              className={`${styles.actionBtn} ${compareList.includes(product.id) ? styles.active : ''}`}
                              onClick={() => toggleCompare(product.id)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              title="Compare"
                            >
                              <i className="bi bi-files"></i>
                            </motion.button>
                            <motion.button
                              className={styles.actionBtn}
                              onClick={() => handleQuickView(product)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              title="Quick view"
                            >
                              <i className="bi bi-eye"></i>
                            </motion.button>
                          </div>

                          {/* Stock Indicator */}
                          {product.inStock && (
                            <div className={styles.stockIndicator}>
                              <span className={styles.stockDot}></span>
                              <span>{product.stockCount} left</span>
                            </div>
                          )}
                        </div>

                        {/* Product Info */}
                        <div className={styles.productInfo}>
                          <div className={styles.productHeader}>
                            <h3 className={styles.productName}>{product.name}</h3>
                            <p className={styles.productDesigner}>by {product.designer}</p>
                          </div>

                          {/* Rating */}
                          <div className={styles.productRating}>
                            <div className={styles.stars}>
                              {[...Array(5)].map((_, i) => (
                                <i 
                                  key={i} 
                                  className={`bi ${i < Math.floor(product.rating) ? 'bi-star-fill' : 'bi-star'}`}
                                  style={{ color: i < Math.floor(product.rating) ? '#ffd700' : '#ddd' }}
                                ></i>
                              ))}
                            </div>
                            <span className={styles.reviewCount}>({product.reviews})</span>
                          </div>

                          {/* Tags */}
                          <div className={styles.productTags}>
                            <span className={styles.tag}>
                              <i className="bi bi-tag"></i>
                              {product.occasion}
                            </span>
                            <span className={styles.tag}>
                              <i className="bi bi-calendar"></i>
                              {product.season}
                            </span>
                          </div>

                          {/* Price and Actions */}
                          <div className={styles.productFooter}>
                            <div className={styles.priceSection}>
                              <span className={styles.currentPrice}>{formatUGX(product.price)}</span>
                              {product.originalPrice && (
                                <span className={styles.originalPrice}>{formatUGX(product.originalPrice)}</span>
                              )}
                            </div>
                            
                            <div className={styles.productActions}>
                              <motion.button 
                                className={styles.addToCartBtn}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                disabled={!product.inStock}
                              >
                                {product.inStock ? (
                                  <>
                                    <i className="bi bi-bag-plus"></i>
                                    <span>Add</span>
                                  </>
                                ) : (
                                  <span>Sold Out</span>
                                )}
                              </motion.button>
                              
                              {viewMode === 'list' && (
                                <motion.button 
                                  className={styles.quickViewBtn}
                                  onClick={() => handleQuickView(product)}
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  <i className="bi bi-eye"></i>
                                  <span>Quick View</span>
                                </motion.button>
                              )}
                            </div>
                          </div>

                          {/* Delivery Info - List View Only */}
                          {viewMode === 'list' && (
                            <div className={styles.deliveryInfo}>
                              <i className="bi bi-truck"></i>
                              <span>Delivery in {product.deliveryTime}</span>
                              {product.sustainability && (
                                <>
                                  <span className={styles.separator}>•</span>
                                  <i className="bi bi-tree"></i>
                                  <span>{product.sustainability}</span>
                                </>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Card Glow Effect */}
                        <div className="card-glow"></div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Empty State */}
              {filteredProducts.length === 0 && (
                <motion.div 
                  className={styles.emptyState}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className={styles.emptyStateIcon}>
                    <i className="bi bi-search"></i>
                  </div>
                  <h3>No matches found</h3>
                  <p>Try adjusting your filters or check back later for new arrivals.</p>
                  <motion.button 
                    className={styles.resetBtn}
                    onClick={resetFilters}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <i className="bi bi-arrow-repeat"></i>
                    Reset Filters
                  </motion.button>
                </motion.div>
              )}

              {/* Load More */}
              {filteredProducts.length > 0 && displayCount < filteredProducts.length && (
                <motion.div 
                  className={styles.loadMoreContainer}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.button 
                    className={styles.loadMoreBtn}
                    onClick={loadMore}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Load More
                    <span className={styles.loadMoreCount}>
                      {filteredProducts.length - displayCount} remaining
                    </span>
                  </motion.button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Recently Viewed Section */}
      {recentlyViewed.length > 0 && (
        <section className={styles.recentlyViewedSection}>
          <div className="container">
            <motion.div 
              className={styles.sectionHeader}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2>
                <i className="bi bi-clock-history"></i>
                Recently Viewed
              </h2>
              <p>Pick up where you left off</p>
            </motion.div>

            <motion.div 
              className={styles.recentlyViewedGrid}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {recentlyViewed.map(product => (
                <motion.div
                  key={product.id}
                  variants={fadeInUp}
                  className={styles.recentlyViewedCard}
                  onClick={() => handleQuickView(product)}
                >
                  <img src={product.image} alt={product.name} />
                  <div className={styles.recentlyViewedOverlay}>
                    <h4>{product.name}</h4>
                    <p>{formatUGX(product.price)}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Occasion Inspiration */}
      <section className={styles.occasionSection}>
        <div className="container">
          <motion.div 
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>
              <i className="bi bi-calendar-heart"></i>
              Shop by Occasion
            </h2>
            <p>Find the perfect piece for your moment</p>
          </motion.div>

          <motion.div 
            className={styles.occasionGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {occasions.map(occasion => (
              <motion.div
                key={occasion.id}
                variants={fadeInUp}
                className={styles.occasionCard}
                whileHover={{ y: -10 }}
              >
                <div className={styles.occasionIcon}>
                  <i className={occasion.icon}></i>
                </div>
                <h3>{occasion.name}</h3>
                <p>{occasion.count} pieces</p>
                <motion.button 
                  className={styles.occasionBtn}
                  whileHover={{ x: 5 }}
                >
                  Explore <i className="bi-arrow-right"></i>
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Seasonal Collections */}
      <section className={styles.seasonalSection}>
        <div className="container">
          <motion.div 
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>
              <i className="bi bi-calendar3"></i>
              Seasonal Collections
            </h2>
            <p>Curated for the season ahead</p>
          </motion.div>

          <motion.div 
            className={styles.seasonalGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {seasons.map(season => (
              <motion.div
                key={season.id}
                variants={fadeInUp}
                className={styles.seasonalCard}
                whileHover={{ scale: 1.02 }}
              >
                <div className={styles.seasonalContent}>
                  <h3>{season.name}</h3>
                  <p>{season.count} new pieces</p>
                  <motion.button 
                    className={styles.seasonalBtn}
                    whileHover={{ x: 5 }}
                  >
                    View Collection <i className="bi-arrow-right"></i>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Modals */}
      <QuickViewModal
        isOpen={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
        product={selectedProduct}
        onAddToWishlist={toggleWishlist}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        formatUGX={formatUGX}
      />

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />

      <ComparisonTool
        isOpen={comparisonOpen}
        onClose={() => setComparisonOpen(false)}
        products={newArrivalsData.filter(p => compareList.includes(p.id))}
        onRemoveFromCompare={toggleCompare}
        formatUGX={formatUGX}
      />
    </div>
  );
};

export default NewArrivals;