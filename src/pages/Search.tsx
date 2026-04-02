// pages/Search.tsx
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './Search.module.css';

// Import the Product type from your types file
import type { Product } from '../types';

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

// Sample product data (same as in modal)
const allProducts: Product[] = [
  {
    id: 1,
    name: 'Midnight Sapphire Gown',
    designer: 'Sheilah Gashumba',
    category: 'evening',
    price: 2850000,
    originalPrice: 3450000,
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Limited',
    rating: 4.8,
    reviews: 24,
    inStock: true,
    tags: ['evening', 'gown', 'luxury'],
    colors: ['black', 'blue'],
    sizes: ['S', 'M', 'L']
  },
  {
    id: 2,
    name: 'Rose Gold Cocktail Dress',
    designer: 'GashLuxe Couture',
    category: 'cocktail',
    price: 1950000,
    originalPrice: 2450000,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'New',
    rating: 4.9,
    reviews: 18,
    inStock: true,
    tags: ['cocktail', 'party', 'glam'],
    colors: ['gold', 'pink'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 3,
    name: 'Champagne Sequin Jumpsuit',
    designer: 'Sheilah Gashumba',
    category: 'evening',
    price: 2250000,
    originalPrice: 2800000,
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: '-20%',
    rating: 4.7,
    reviews: 15,
    inStock: true,
    tags: ['evening', 'jumpsuit', 'party'],
    colors: ['champagne', 'gold'],
    sizes: ['S', 'M', 'L']
  },
  {
    id: 4,
    name: 'Emerald Velvet Blazer',
    designer: 'GashLuxe Couture',
    category: 'daywear',
    price: 1650000,
    originalPrice: 1950000,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Best Seller',
    rating: 4.9,
    reviews: 32,
    inStock: true,
    tags: ['daywear', 'blazer', 'office'],
    colors: ['emerald', 'navy'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 5,
    name: 'Diamond Mesh Bag',
    designer: 'GashLuxe Accessories',
    category: 'accessories',
    price: 890000,
    originalPrice: 1200000,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1591561954555-607968c9a12c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Sale',
    rating: 4.8,
    reviews: 45,
    inStock: true,
    tags: ['accessories', 'bag', 'evening'],
    colors: ['silver', 'gold'],
    sizes: ['One Size']
  },
  {
    id: 6,
    name: 'Silk Peony Dress',
    designer: 'Sheilah Gashumba',
    category: 'cocktail',
    price: 2100000,
    originalPrice: 2600000,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Exclusive',
    rating: 5.0,
    reviews: 11,
    inStock: true,
    tags: ['cocktail', 'dress', 'floral'],
    colors: ['pink', 'red'],
    sizes: ['S', 'M', 'L']
  },
  {
    id: 7,
    name: 'Crystal Heels',
    designer: 'GashLuxe Footwear',
    category: 'accessories',
    price: 750000,
    originalPrice: 950000,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'New',
    rating: 4.8,
    reviews: 23,
    inStock: true,
    tags: ['accessories', 'shoes', 'heels'],
    colors: ['crystal', 'silver'],
    sizes: ['36', '37', '38', '39', '40']
  },
  {
    id: 8,
    name: 'Modern Gomesi',
    designer: 'Sheilah Gashumba',
    category: 'cultural', // Now this is valid
    price: 2950000,
    originalPrice: 3450000,
    image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Cultural Heritage',
    rating: 5.0,
    reviews: 14,
    inStock: true,
    tags: ['cultural', 'traditional', 'ceremony'],
    colors: ['multi', 'gold'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 9,
    name: 'Kente Blazer',
    designer: 'Sheilah Gashumba',
    category: 'daywear',
    price: 2250000,
    originalPrice: 2650000,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'African Heritage',
    rating: 4.9,
    reviews: 9,
    inStock: true,
    tags: ['cultural', 'blazer', 'statement'],
    colors: ['gold', 'red', 'black'],
    sizes: ['S', 'M', 'L']
  },
  {
    id: 10,
    name: 'Gold Statement Necklace',
    designer: 'GashLuxe Jewelry',
    category: 'accessories',
    price: 450000,
    originalPrice: 650000,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Sale',
    rating: 4.9,
    reviews: 56,
    inStock: true,
    tags: ['accessories', 'jewelry', 'gold'],
    colors: ['gold'],
    sizes: ['One Size']
  }
];

// Categories for filter
const categories = [
  { id: 'evening', name: 'Evening Gowns', count: 24 },
  { id: 'cocktail', name: 'Cocktail Dresses', count: 18 },
  { id: 'daywear', name: 'Day Wear', count: 15 },
  { id: 'accessories', name: 'Accessories', count: 12 },
  { id: 'cultural', name: 'Cultural Wear', count: 8 },
];

// Designers for filter
const designers = [
  { id: 'sheilah-gashumba', name: 'Sheilah Gashumba', count: 24 },
  { id: 'gashluxe-couture', name: 'GashLuxe Couture', count: 18 },
  { id: 'gashluxe-accessories', name: 'GashLuxe Accessories', count: 15 },
  { id: 'gashluxe-footwear', name: 'GashLuxe Footwear', count: 12 },
  { id: 'gashluxe-jewelry', name: 'GashLuxe Jewelry', count: 8 },
];

const Search: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [filteredResults, setFilteredResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedDesigners, setSelectedDesigners] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3500000]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [displayCount, setDisplayCount] = useState(9);

  // Wrap performSearch in useCallback to memoize it
  const performSearch = useCallback((query: string) => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const term = query.toLowerCase();
      const results = allProducts.filter(p => 
        p.name.toLowerCase().includes(term) ||
        p.designer.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        (p.tags && p.tags.some(tag => tag.toLowerCase().includes(term)))
      );
      
      setSearchResults(results);
      setFilteredResults(results);
      setIsLoading(false);
    }, 500);
  }, []);

  // Get search term from URL - Fixed by using a ref or just handling it differently
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('q');
    if (query) {
      // Instead of setting state synchronously, just call performSearch
      // and let the searchTerm be set from the URL parameter directly
      setSearchTerm(query);
      performSearch(query);
    } else {
      setIsLoading(false);
    }
  }, [location.search, performSearch]);

  // Apply filters - Fixed by using useMemo instead of useEffect with setState
  const filteredAndSortedResults = React.useMemo(() => {
    let filtered = [...searchResults];

    // Filter by categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }

    // Filter by designers
    if (selectedDesigners.length > 0) {
      filtered = filtered.filter(p => 
        selectedDesigners.includes(p.designer.toLowerCase().replace(/\s+/g, '-'))
      );
    }

    // Filter by price
    filtered = filtered.filter(p => 
      p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Apply sorting
    switch(sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // In a real app, you'd sort by date
        break;
      default: // relevance - keep as is
        break;
    }

    return filtered;
  }, [searchResults, selectedCategories, selectedDesigners, priceRange, sortBy]);

  // Update filtered results and reset display count when filtered results change
  useEffect(() => {
    setFilteredResults(filteredAndSortedResults);
    setDisplayCount(9);
  }, [filteredAndSortedResults]);

  // Toggle category filter
  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId) ? prev.filter(c => c !== categoryId) : [...prev, categoryId]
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
    setDisplayCount(prev => Math.min(prev + 6, filteredResults.length));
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

  // Highlight matching text
  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return parts.map((part, i) => 
      part.toLowerCase() === highlight.toLowerCase() ? 
        <mark key={i} className={styles.highlight}>{part}</mark> : part
    );
  };

  return (
    <div className={styles.search}>
      {/* Header */}
      <section className={styles.header}>
        <div className="container">
          <motion.div 
            className={styles.headerContent}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className={styles.headerTitle}>
              Search <span className={styles.textGradient}>Results</span>
            </h1>
            
            {/* Search Bar */}
            <div className={styles.searchBar}>
              <i className="bi bi-search"></i>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && performSearch(searchTerm)}
                placeholder="Search products, designers, categories..."
                className={styles.searchInput}
              />
              <button 
                className={styles.searchBtn}
                onClick={() => performSearch(searchTerm)}
              >
                Search
              </button>
            </div>

            {/* Search Stats */}
            <div className={styles.searchStats}>
              <span>
                Found <strong>{filteredResults.length}</strong> results for "{searchTerm}"
              </span>
              {searchResults.length > 0 && filteredResults.length !== searchResults.length && (
                <span className={styles.filteredNote}>
                  (filtered from {searchResults.length})
                </span>
              )}
            </div>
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
              transition={{ delay: 0.2 }}
            >
              <div className={styles.filterSection}>
                <h3 className={styles.filterTitle}>
                  <i className="bi bi-funnel"></i>
                  Filters
                </h3>

                {/* Categories */}
                <div className={styles.filterGroup}>
                  <h4>Categories</h4>
                  {categories.map(cat => (
                    <label key={cat.id} className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.id)}
                        onChange={() => toggleCategory(cat.id)}
                      />
                      <span>{cat.name}</span>
                      <span className={styles.filterCount}>{cat.count}</span>
                    </label>
                  ))}
                </div>

                {/* Designers */}
                <div className={styles.filterGroup}>
                  <h4>Designers</h4>
                  {designers.map(des => (
                    <label key={des.id} className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={selectedDesigners.includes(des.id)}
                        onChange={() => toggleDesigner(des.id)}
                      />
                      <span>{des.name}</span>
                      <span className={styles.filterCount}>{des.count}</span>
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
                {(selectedCategories.length > 0 || selectedDesigners.length > 0 || 
                  priceRange[0] > 0 || priceRange[1] < 3500000) && (
                  <button 
                    className={styles.resetFilters}
                    onClick={() => {
                      setSelectedCategories([]);
                      setSelectedDesigners([]);
                      setPriceRange([0, 3500000]);
                    }}
                  >
                    <i className="bi bi-arrow-repeat"></i>
                    Reset Filters
                  </button>
                )}
              </div>
            </motion.div>

            {/* Results Area */}
            <div className={styles.resultsArea}>
              {/* Toolbar */}
              <motion.div 
                className={styles.toolbar}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className={styles.toolbarLeft}>
                  <span className={styles.resultsCount}>
                    Showing <strong>{Math.min(displayCount, filteredResults.length)}</strong> of{' '}
                    <strong>{filteredResults.length}</strong> results
                  </span>
                </div>
                
                <div className={styles.toolbarRight}>
                  {/* Sort Dropdown */}
                  <div className={styles.sortDropdown}>
                    <i className="bi bi-arrow-down-up"></i>
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                      <option value="relevance">Relevance</option>
                      <option value="newest">Newest</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Top Rated</option>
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

              {/* Loading State */}
              {isLoading ? (
                <div className={styles.loading}>
                  <div className={styles.spinner}></div>
                  <p>Searching for "{searchTerm}"...</p>
                </div>
              ) : filteredResults.length > 0 ? (
                <>
                  {/* Results Grid */}
                  <motion.div 
                    className={`${styles.resultsGrid} ${viewMode === 'list' ? styles.listView : ''}`}
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                  >
                    <AnimatePresence>
                      {filteredResults.slice(0, displayCount).map(product => (
                        <motion.div
                          key={product.id}
                          variants={fadeInUp}
                          layout
                          className={styles.productCardWrapper}
                        >
                          <div className={`${styles.productCard} card-5d`}>
                            {/* Image Section */}
                            <div className={styles.productImageSection}>
                              <img src={product.image} alt={product.name} />
                              {product.badge && (
                                <span className={styles.productBadge}>{product.badge}</span>
                              )}
                              <button 
                                className={`${styles.wishlistBtn} ${wishlist.includes(product.id) ? styles.active : ''}`}
                                onClick={() => toggleWishlist(product.id)}
                              >
                                <i className={`bi ${wishlist.includes(product.id) ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                              </button>
                            </div>

                            {/* Product Info */}
                            <div className={styles.productInfo}>
                              <h3 className={styles.productName}>
                                {highlightText(product.name, searchTerm)}
                              </h3>
                              <p className={styles.productDesigner}>
                                by {highlightText(product.designer, searchTerm)}
                              </p>
                              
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

                              <div className={styles.priceSection}>
                                <span className={styles.price}>{formatUGX(product.price)}</span>
                                {product.originalPrice && (
                                  <span className={styles.originalPrice}>{formatUGX(product.originalPrice)}</span>
                                )}
                              </div>

                              <div className={styles.productActions}>
                                <motion.button 
                                  className={styles.viewProductBtn}
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => navigate(`/product/${product.id}`)}
                                >
                                  View Product
                                  <i className="bi-arrow-right"></i>
                                </motion.button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>

                  {/* Load More */}
                  {displayCount < filteredResults.length && (
                    <motion.div 
                      className={styles.loadMoreContainer}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <button className={styles.loadMoreBtn} onClick={loadMore}>
                        Load More Results
                        <span className={styles.loadMoreCount}>
                          {filteredResults.length - displayCount} remaining
                        </span>
                      </button>
                    </motion.div>
                  )}
                </>
              ) : (
                /* No Results State */
                <div className={styles.noResults}>
                  <i className="bi bi-search"></i>
                  <h2>No results found</h2>
                  <p>We couldn't find any matches for "{searchTerm}"</p>
                  
                  <div className={styles.suggestions}>
                    <h3>Suggestions:</h3>
                    <ul>
                      <li>Check your spelling</li>
                      <li>Try more general keywords</li>
                      <li>Try different keywords</li>
                      <li>Browse our categories below</li>
                    </ul>
                  </div>

                  <div className={styles.popularCategories}>
                    <h3>Popular Categories</h3>
                    <div className={styles.categoryLinks}>
                      <button onClick={() => navigate('/collections/evening-gowns')}>Evening Gowns</button>
                      <button onClick={() => navigate('/collections/cocktail')}>Cocktail Dresses</button>
                      <button onClick={() => navigate('/collections/accessories')}>Accessories</button>
                      <button onClick={() => navigate('/sale')}>Sale</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Search;