// pages/Sale.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import styles from './Sale.module.css';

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
      staggerChildren: 0.05
    }
  }
};

// Sale products data
const saleProducts = [
  {
    id: 301,
    name: 'Midnight Sapphire Gown',
    designer: 'Sheilah Gashumba',
    price: 1995000,
    originalPrice: 2850000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Flash Sale',
    category: 'evening',
    tags: ['evening', 'gown', 'luxury'],
    colors: ['#1a0f1a', '#ffd700'],
    sizes: ['S', 'M'],
    rating: 4.8,
    reviews: 24,
    inStock: true,
    stockCount: 3,
    endDate: '2024-04-15',
    savings: 855000
  },
  {
    id: 302,
    name: 'Rose Gold Cocktail Dress',
    designer: 'GashLuxe Couture',
    price: 1365000,
    originalPrice: 1950000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Limited Stock',
    category: 'cocktail',
    tags: ['cocktail', 'party', 'glam'],
    colors: ['#b76e79', '#ffd700'],
    sizes: ['XS', 'S'],
    rating: 4.9,
    reviews: 18,
    inStock: true,
    stockCount: 2,
    endDate: '2024-04-10',
    savings: 585000
  },
  {
    id: 303,
    name: 'Champagne Sequin Jumpsuit',
    designer: 'Sheilah Gashumba',
    price: 1575000,
    originalPrice: 2250000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Last Chance',
    category: 'evening',
    tags: ['evening', 'jumpsuit', 'party'],
    colors: ['#f7e7ce', '#ffd700'],
    sizes: ['M', 'L'],
    rating: 4.7,
    reviews: 15,
    inStock: true,
    stockCount: 4,
    endDate: '2024-04-12',
    savings: 675000
  },
  {
    id: 304,
    name: 'Emerald Velvet Blazer',
    designer: 'GashLuxe Couture',
    price: 1155000,
    originalPrice: 1650000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Best Seller',
    category: 'daywear',
    tags: ['daywear', 'blazer', 'office'],
    colors: ['#008000', '#000000'],
    sizes: ['S', 'M', 'L'],
    rating: 4.9,
    reviews: 32,
    inStock: true,
    stockCount: 5,
    endDate: '2024-04-20',
    savings: 495000
  },
  {
    id: 305,
    name: 'Diamond Mesh Bag',
    designer: 'GashLuxe Accessories',
    price: 623000,
    originalPrice: 890000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1591561954555-607968c9a12c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: '70% OFF',
    category: 'accessories',
    tags: ['accessories', 'bag', 'evening'],
    colors: ['#ffd700', '#c0c0c0'],
    sizes: ['ONE SIZE'],
    rating: 4.8,
    reviews: 45,
    inStock: true,
    stockCount: 8,
    endDate: '2024-04-08',
    savings: 267000
  },
  {
    id: 306,
    name: 'Silk Peony Dress',
    designer: 'Sheilah Gashumba',
    price: 1470000,
    originalPrice: 2100000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Final Reduction',
    category: 'cocktail',
    tags: ['cocktail', 'dress', 'floral'],
    colors: ['#ffb6c1', '#ffe5b4'],
    sizes: ['XS', 'S'],
    rating: 5.0,
    reviews: 11,
    inStock: true,
    stockCount: 1,
    endDate: '2024-04-05',
    savings: 630000
  },
  {
    id: 307,
    name: 'Crystal Heels',
    designer: 'GashLuxe Footwear',
    price: 525000,
    originalPrice: 750000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Flash Sale',
    category: 'accessories',
    tags: ['accessories', 'shoes', 'heels'],
    colors: ['#ffffff', '#ffd700'],
    sizes: ['37', '38', '39'],
    rating: 4.8,
    reviews: 23,
    inStock: true,
    stockCount: 6,
    endDate: '2024-04-07',
    savings: 225000
  },
  {
    id: 308,
    name: 'Ivory Lace Maxi',
    designer: 'Sheilah Gashumba',
    price: 2275000,
    originalPrice: 3250000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Limited',
    category: 'evening',
    tags: ['evening', 'gown', 'bridal'],
    colors: ['#ffffff', '#f0f0f0'],
    sizes: ['M'],
    rating: 4.9,
    reviews: 17,
    inStock: true,
    stockCount: 1,
    endDate: '2024-04-03',
    savings: 975000
  },
  {
    id: 309,
    name: 'Gold Statement Necklace',
    designer: 'GashLuxe Jewelry',
    price: 315000,
    originalPrice: 450000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: '70% OFF',
    category: 'accessories',
    tags: ['accessories', 'jewelry', 'gold'],
    colors: ['#ffd700'],
    sizes: ['ONE SIZE'],
    rating: 4.9,
    reviews: 56,
    inStock: true,
    stockCount: 12,
    endDate: '2024-04-18',
    savings: 135000
  },
  {
    id: 310,
    name: 'Modern Gomesi',
    designer: 'Sheilah Gashumba',
    price: 2065000,
    originalPrice: 2950000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Heritage Sale',
    category: 'cultural',
    tags: ['cultural', 'traditional', 'ceremony'],
    colors: ['#ff1493', '#ffd700', '#800020'],
    sizes: ['S', 'M'],
    rating: 5.0,
    reviews: 14,
    inStock: true,
    stockCount: 2,
    endDate: '2024-04-14',
    savings: 885000
  },
  {
    id: 311,
    name: 'Kente Blazer',
    designer: 'Sheilah Gashumba',
    price: 1575000,
    originalPrice: 2250000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Cultural',
    category: 'daywear',
    tags: ['cultural', 'blazer', 'statement'],
    colors: ['#ffd700', '#000000', '#008000'],
    sizes: ['M', 'L'],
    rating: 4.9,
    reviews: 9,
    inStock: true,
    stockCount: 3,
    endDate: '2024-04-16',
    savings: 675000
  },
  {
    id: 312,
    name: 'Peach Silk Jumpsuit',
    designer: 'GashLuxe',
    price: 1155000,
    originalPrice: 1650000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'New to Sale',
    category: 'daywear',
    tags: ['daywear', 'jumpsuit', 'casual'],
    colors: ['#ffdab9', '#ffe5b4'],
    sizes: ['S', 'M', 'L'],
    rating: 4.7,
    reviews: 6,
    inStock: true,
    stockCount: 5,
    endDate: '2024-04-22',
    savings: 495000
  }
];

// Discount categories
const discountCategories = [
  { id: 'all', name: 'All Sale', icon: 'bi-tag', count: saleProducts.length },
  { id: '30', name: '30% Off', icon: 'bi-percent', count: saleProducts.filter(p => p.discount === 30).length },
  { id: '50', name: '50% Off', icon: 'bi-percent', count: 0 },
  { id: '70', name: '70% Off', icon: 'bi-percent', count: saleProducts.filter(p => p.badge === '70% OFF').length },
  { id: 'flash', name: 'Flash Sale', icon: 'bi-lightning', count: saleProducts.filter(p => p.badge === 'Flash Sale').length },
  { id: 'last-chance', name: 'Last Chance', icon: 'bi-exclamation-triangle', count: saleProducts.filter(p => p.badge === 'Last Chance' || p.badge === 'Final Reduction').length },
];

// Size filters
const sizeFilters = ['XS', 'S', 'M', 'L', 'XL', 'ONE SIZE'];

// Designer filters
const designerFilters = [
  { id: 'sheilah-gashumba', name: 'Sheilah Gashumba', count: saleProducts.filter(p => p.designer === 'Sheilah Gashumba').length },
  { id: 'gashluxe-couture', name: 'GashLuxe Couture', count: saleProducts.filter(p => p.designer === 'GashLuxe Couture').length },
  { id: 'gashluxe-accessories', name: 'GashLuxe Accessories', count: saleProducts.filter(p => p.designer === 'GashLuxe Accessories').length },
  { id: 'gashluxe-footwear', name: 'GashLuxe Footwear', count: saleProducts.filter(p => p.designer === 'GashLuxe Footwear').length },
  { id: 'gashluxe-jewelry', name: 'GashLuxe Jewelry', count: saleProducts.filter(p => p.designer === 'GashLuxe Jewelry').length },
];

const Sale: React.FC = () => {
  const navigate = useNavigate();
  const [filteredProducts, setFilteredProducts] = useState(saleProducts);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('discount');
  const [selectedDiscount, setSelectedDiscount] = useState('all');
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedDesigners, setSelectedDesigners] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3500000]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [displayCount, setDisplayCount] = useState(9);
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Filter and sort products
  useEffect(() => {
    let filtered = [...saleProducts];

    // Filter by discount category
    if (selectedDiscount === '30') {
      filtered = filtered.filter(p => p.discount === 30);
    } else if (selectedDiscount === '70') {
      filtered = filtered.filter(p => p.badge === '70% OFF');
    } else if (selectedDiscount === 'flash') {
      filtered = filtered.filter(p => p.badge === 'Flash Sale');
    } else if (selectedDiscount === 'last-chance') {
      filtered = filtered.filter(p => p.badge === 'Last Chance' || p.badge === 'Final Reduction');
    }

    // Filter by sizes
    if (selectedSizes.length > 0) {
      filtered = filtered.filter(p => 
        p.sizes.some(size => selectedSizes.includes(size))
      );
    }

    // Filter by designers
    if (selectedDesigners.length > 0) {
      filtered = filtered.filter(p => 
        selectedDesigners.includes(p.designer.toLowerCase().replace(/\s+/g, '-'))
      );
    }

    // Filter by price range
    filtered = filtered.filter(p => 
      p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Apply sorting
    switch(sortBy) {
      case 'discount':
        filtered.sort((a, b) => b.discount - a.discount);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'savings':
        filtered.sort((a, b) => b.savings - a.savings);
        break;
      case 'ending-soon':
        filtered.sort((a, b) => new Date(a.endDate).getTime() - new Date(b.endDate).getTime());
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
    setDisplayCount(9);
  }, [selectedDiscount, selectedSizes, selectedDesigners, priceRange, sortBy]);

  // Toggle size filter
  const toggleSize = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  // Toggle designer filter
  const toggleDesigner = (designerId: string) => {
    setSelectedDesigners(prev =>
      prev.includes(designerId) ? prev.filter(d => d !== designerId) : [...prev, designerId]
    );
  };

  // Toggle wishlist
  const toggleWishlist = (productId: number) => {
    setWishlist(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  // Load more
  const loadMore = () => {
    setDisplayCount(prev => Math.min(prev + 6, filteredProducts.length));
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
    <div className={styles.sale}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}></div>
        <div className="container">
          <motion.div 
            className={styles.heroContent}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className={styles.heroSubtitle}> LIMITED TIME OFFER</span>
            <h1 className={styles.heroTitle}>
              The <span className={styles.textGradient}>Sale</span>
            </h1>
            <p className={styles.heroDescription}>
              Exclusive discounts on luxury pieces. Up to 70% off. While stocks last.
            </p>

            {/* Countdown Timer */}
            <div className={styles.countdownTimer}>
              <div className={styles.countdownItem}>
                <span className={styles.countdownValue}>{timeLeft.days}</span>
                <span className={styles.countdownLabel}>Days</span>
              </div>
              <div className={styles.countdownItem}>
                <span className={styles.countdownValue}>{timeLeft.hours}</span>
                <span className={styles.countdownLabel}>Hours</span>
              </div>
              <div className={styles.countdownItem}>
                <span className={styles.countdownValue}>{timeLeft.minutes}</span>
                <span className={styles.countdownLabel}>Minutes</span>
              </div>
              <div className={styles.countdownItem}>
                <span className={styles.countdownValue}>{timeLeft.seconds}</span>
                <span className={styles.countdownLabel}>Seconds</span>
              </div>
            </div>

            {/* Sale Stats */}
            <div className={styles.saleStats}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>Up to 70%</span>
                <span className={styles.statLabel}>Discount</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>{saleProducts.length}+</span>
                <span className={styles.statLabel}>Items on Sale</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>Flash</span>
                <span className={styles.statLabel}>Daily Deals</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Discount Categories */}
      <section className={styles.categoriesSection}>
        <div className="container">
          <motion.div 
            className={styles.discountCategories}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {discountCategories.map(cat => (
              <motion.button
                key={cat.id}
                className={`${styles.categoryPill} ${selectedDiscount === cat.id ? styles.active : ''}`}
                onClick={() => setSelectedDiscount(cat.id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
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
          <div className={styles.contentGrid}>
            {/* Filter Sidebar */}
            <motion.div 
              className={styles.filterSidebar}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className={styles.filterSection}>
                <h3 className={styles.filterTitle}>
                  <i className="bi bi-funnel"></i>
                  Filters
                </h3>
                
                {/* Size Filter */}
                <div className={styles.filterGroup}>
                  <h4>Size</h4>
                  <div className={styles.sizeOptions}>
                    {sizeFilters.map(size => (
                      <button
                        key={size}
                        className={`${styles.sizeBtn} ${selectedSizes.includes(size) ? styles.active : ''}`}
                        onClick={() => toggleSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Designer Filter */}
                <div className={styles.filterGroup}>
                  <h4>Designer</h4>
                  {designerFilters.map(designer => (
                    <label key={designer.id} className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={selectedDesigners.includes(designer.id)}
                        onChange={() => toggleDesigner(designer.id)}
                      />
                      <span>{designer.name}</span>
                      <span className={styles.filterCount}>{designer.count}</span>
                    </label>
                  ))}
                </div>

                {/* Price Range */}
                <div className={styles.filterGroup}>
                  <h4>Price Range</h4>
                  <div className={styles.priceRange}>
                    <div className={styles.priceInputs}>
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                        placeholder="Min"
                      />
                      <span>to</span>
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 3500000])}
                        placeholder="Max"
                      />
                    </div>
                  </div>
                </div>

                {/* Reset Button */}
                <button 
                  className={styles.resetFilters}
                  onClick={() => {
                    setSelectedDiscount('all');
                    setSelectedSizes([]);
                    setSelectedDesigners([]);
                    setPriceRange([0, 3500000]);
                    setSortBy('discount');
                  }}
                >
                  <i className="bi bi-arrow-repeat"></i>
                  Reset All Filters
                </button>
              </div>
            </motion.div>

            {/* Products Area */}
            <div className={styles.productsArea}>
              {/* Toolbar */}
              <motion.div 
                className={styles.toolbar}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className={styles.toolbarLeft}>
                  <span className={styles.resultsCount}>
                    Showing <strong>{Math.min(displayCount, filteredProducts.length)}</strong> of{' '}
                    <strong>{filteredProducts.length}</strong> sale items
                  </span>
                </div>
                
                <div className={styles.toolbarRight}>
                  {/* Sort Dropdown */}
                  <div className={styles.sortDropdown}>
                    <i className="bi bi-arrow-down-up"></i>
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                      <option value="discount">Biggest Discount</option>
                      <option value="savings">Biggest Savings</option>
                      <option value="ending-soon">Ending Soon</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                    </select>
                  </div>

                  {/* View Toggle */}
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
                  {filteredProducts.slice(0, displayCount).map(product => (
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
                            <span className={`${styles.discountBadge} ${styles[`discount${product.discount}`]}`}>
                              -{product.discount}%
                            </span>
                            {product.badge && (
                              <span className={`${styles.saleBadge} ${styles[product.badge.toLowerCase().replace(/\s+/g, '')]}`}>
                                {product.badge}
                              </span>
                            )}
                            {product.stockCount <= 3 && (
                              <span className={styles.lowStockBadge}>
                                Only {product.stockCount} left
                              </span>
                            )}
                          </div>

                          {/* Wishlist Button */}
                          <button 
                            className={`${styles.wishlistBtn} ${wishlist.includes(product.id) ? styles.active : ''}`}
                            onClick={() => toggleWishlist(product.id)}
                          >
                            <i className={`bi ${wishlist.includes(product.id) ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                          </button>

                          {/* Savings Badge */}
                          <div className={styles.savingsBadge}>
                            <span>Save {formatUGX(product.savings)}</span>
                          </div>
                        </div>

                        {/* Product Info */}
                        <div className={styles.productInfo}>
                          <h3 className={styles.productName}>{product.name}</h3>
                          <p className={styles.productDesigner}>by {product.designer}</p>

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
                            <span>({product.reviews})</span>
                          </div>

                          {/* Price */}
                          <div className={styles.priceSection}>
                            <span className={styles.salePrice}>{formatUGX(product.price)}</span>
                            <span className={styles.originalPrice}>{formatUGX(product.originalPrice)}</span>
                          </div>

                          {/* Tags */}
                          <div className={styles.productTags}>
                            {product.tags.map(tag => (
                              <span key={tag} className={styles.tag}>#{tag}</span>
                            ))}
                          </div>

                          {/* End Date */}
                          <div className={styles.endDate}>
                            <i className="bi bi-clock"></i>
                            <span>Ends {new Date(product.endDate).toLocaleDateString('en-UG', { month: 'short', day: 'numeric' })}</span>
                          </div>

                          {/* Action Buttons */}
                          <div className={styles.productActions}>
                            <motion.button 
                              className={styles.addToCartBtn}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => navigate(`/product/${product.id}`)}
                            >
                              <i className="bi bi-bag-plus"></i>
                              Add to Cart
                            </motion.button>
                            {viewMode === 'list' && (
                              <motion.button 
                                className={styles.quickViewBtn}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <i className="bi bi-eye"></i>
                                Quick View
                              </motion.button>
                            )}
                          </div>
                        </div>

                        {/* Card Glow */}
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
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <i className="bi bi-tag"></i>
                  <h3>No sale items found</h3>
                  <p>Try adjusting your filters to see more products</p>
                  <button 
                    className={styles.resetBtn}
                    onClick={() => {
                      setSelectedDiscount('all');
                      setSelectedSizes([]);
                      setSelectedDesigners([]);
                      setPriceRange([0, 3500000]);
                    }}
                  >
                    Reset Filters
                  </button>
                </motion.div>
              )}

              {/* Load More */}
              {filteredProducts.length > 0 && displayCount < filteredProducts.length && (
                <motion.div 
                  className={styles.loadMoreContainer}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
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

      {/* Flash Sale Banner */}
      <section className={styles.flashSaleSection}>
        <div className="container">
          <motion.div 
            className={styles.flashSaleBanner}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className={styles.flashSaleContent}>
              <span className={styles.flashBadge}>
                <i className="bi bi-lightning"></i>
                FLASH SALE
              </span>
              <h2>Extra 20% Off Sale Items</h2>
              <p>Use code: FLASH20 at checkout. Limited time only.</p>
              <div className={styles.flashCountdown}>
                <div className={styles.flashCountdownItem}>
                  <span>03</span>
                  <label>Hours</label>
                </div>
                <span>:</span>
                <div className={styles.flashCountdownItem}>
                  <span>24</span>
                  <label>Minutes</label>
                </div>
                <span>:</span>
                <div className={styles.flashCountdownItem}>
                  <span>56</span>
                  <label>Seconds</label>
                </div>
              </div>
              <button className={styles.flashShopBtn}>
                Shop Flash Sale <i className="bi-arrow-right"></i>
              </button>
            </div>
            <div className={styles.flashSaleImage}>
              <img src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Flash Sale" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Sale;