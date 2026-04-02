// pages/Collection.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './Collection.module.css';
import { useCart } from '../context/CartContext';

// Components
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
      staggerChildren: 0.05
    }
  }
};

// Helper function to get random image from array
const getRandomImage = (images: string[]) => {
  return images[Math.floor(Math.random() * images.length)];
};

// Image arrays based on height categories
const tallImages = [
  '/images/myboss19.jpeg',
  '/images/myboss18.jpeg',
  '/images/myboss16.jpeg',
  '/images/myboss15.jpeg',
  '/images/myboss17.jpeg',
  '/images/myboss23.jpeg'
];

const shortImages = [
  '/images/myboss11.jpeg',
  '/images/myboss12.jpeg',
  '/images/myboss13.jpeg',
  '/images/myboss4.jpeg',
  '/images/myboss14.jpeg',
  '/images/myboss22.jpeg'
];

// All products data with local images
const allProducts = [
  // Evening Gowns (tall images)
  {
    id: 1,
    name: 'Midnight Sapphire Gown',
    designer: 'Sheilah Gashumba',
    price: 2850000,
    originalPrice: 3450000,
    image: getRandomImage(tallImages),
    hoverImage: getRandomImage(tallImages),
    badge: 'Limited Edition',
    category: 'evening',
    subcategory: 'gowns',
    tags: ['evening', 'formal', 'luxury'],
    date: '2024-03-01',
    isNew: false,
    colors: ['#000080', '#ffd700', '#c0c0c0'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.8,
    reviews: 24,
    inStock: true,
    stockCount: 3,
    deliveryTime: '2-3 days',
    isExclusive: true,
    season: 'Winter 2024',
    occasion: 'Black Tie',
    material: 'Silk Satin',
    craftsmanship: 'Hand-beaded',
    sustainability: 'Ethically sourced'
  },
  {
    id: 2,
    name: 'Rose Gold Cocktail Dress',
    designer: 'GashLuxe Couture',
    price: 1950000,
    originalPrice: 2450000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'New Arrival',
    category: 'cocktail',
    subcategory: 'dresses',
    tags: ['cocktail', 'party', 'glam'],
    date: '2024-03-15',
    isNew: true,
    colors: ['#b76e79', '#ffd700', '#ffffff'],
    sizes: ['XS', 'S', 'M'],
    rating: 4.9,
    reviews: 18,
    inStock: true,
    stockCount: 5,
    deliveryTime: '2-3 days',
    isExclusive: false,
    season: 'Spring 2024',
    occasion: 'Cocktail Party',
    material: 'Sequin Mesh',
    craftsmanship: 'Hand-sequined',
    sustainability: 'Deadstock fabric'
  },
  {
    id: 3,
    name: 'Champagne Sequin Jumpsuit',
    designer: 'Sheilah Gashumba',
    price: 2250000,
    originalPrice: 2800000,
    image: getRandomImage(tallImages),
    hoverImage: getRandomImage(tallImages),
    badge: '-20%',
    category: 'evening',
    subcategory: 'jumpsuits',
    tags: ['evening', 'party', 'modern'],
    date: '2024-02-28',
    isNew: false,
    colors: ['#f7e7ce', '#ffd700'],
    sizes: ['S', 'M', 'L'],
    rating: 4.7,
    reviews: 15,
    inStock: true,
    stockCount: 4,
    deliveryTime: '2-3 days',
    isExclusive: false,
    season: 'Spring 2024',
    occasion: 'New Year Eve',
    material: 'Sequin',
    craftsmanship: 'Hand-stitched',
    sustainability: 'Low-impact dye'
  },
  {
    id: 4,
    name: 'Emerald Velvet Blazer',
    designer: 'GashLuxe Couture',
    price: 1650000,
    originalPrice: 1950000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'Best Seller',
    category: 'daywear',
    subcategory: 'blazers',
    tags: ['daywear', 'office', 'luxury'],
    date: '2024-03-10',
    isNew: false,
    colors: ['#008000', '#000000'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.9,
    reviews: 32,
    inStock: true,
    stockCount: 7,
    deliveryTime: '1-2 days',
    isExclusive: false,
    season: 'Fall 2024',
    occasion: 'Power Meeting',
    material: 'Velvet',
    craftsmanship: 'Italian tailoring',
    sustainability: 'Vegan'
  },
  {
    id: 5,
    name: 'Diamond Mesh Bag',
    designer: 'GashLuxe Accessories',
    price: 890000,
    originalPrice: 1200000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'Sale',
    category: 'accessories',
    subcategory: 'bags',
    tags: ['accessories', 'evening', 'glam'],
    date: '2024-03-05',
    isNew: false,
    colors: ['#ffd700', '#c0c0c0'],
    sizes: ['ONE SIZE'],
    rating: 4.8,
    reviews: 45,
    inStock: true,
    stockCount: 12,
    deliveryTime: '2-3 days',
    isExclusive: false,
    season: 'Timeless',
    occasion: 'Evening Event',
    material: 'Crystal Mesh',
    craftsmanship: 'Hand-set',
    sustainability: 'Responsibly sourced'
  },
  {
    id: 6,
    name: 'Silk Peony Dress',
    designer: 'Sheilah Gashumba',
    price: 2100000,
    originalPrice: 2600000,
    image: getRandomImage(tallImages),
    hoverImage: getRandomImage(tallImages),
    badge: 'Exclusive',
    category: 'cocktail',
    subcategory: 'dresses',
    tags: ['cocktail', 'feminine', 'floral'],
    date: '2024-03-12',
    isNew: true,
    colors: ['#ffb6c1', '#ffe5b4'],
    sizes: ['XS', 'S', 'M'],
    rating: 5.0,
    reviews: 11,
    inStock: true,
    stockCount: 2,
    deliveryTime: '3-4 days',
    isExclusive: true,
    season: 'Spring 2024',
    occasion: 'Wedding Guest',
    material: 'Silk Chiffon',
    craftsmanship: 'Hand-painted',
    sustainability: 'Natural dyes'
  },
  {
    id: 7,
    name: 'Crystal Heels',
    designer: 'GashLuxe Footwear',
    price: 750000,
    originalPrice: 950000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'New',
    category: 'accessories',
    subcategory: 'shoes',
    tags: ['accessories', 'shoes', 'evening'],
    date: '2024-03-18',
    isNew: true,
    colors: ['#ffffff', '#ffd700'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    rating: 4.8,
    reviews: 23,
    inStock: true,
    stockCount: 8,
    deliveryTime: '2-3 days',
    isExclusive: false,
    season: 'Spring 2024',
    occasion: 'Cocktail',
    material: 'Satin',
    craftsmanship: 'Hand-embellished',
    sustainability: 'Vegan'
  },
  {
    id: 8,
    name: 'Ivory Lace Maxi',
    designer: 'Sheilah Gashumba',
    price: 3250000,
    originalPrice: 3800000,
    image: getRandomImage(tallImages),
    hoverImage: getRandomImage(tallImages),
    badge: 'Limited',
    category: 'evening',
    subcategory: 'gowns',
    tags: ['evening', 'bridal', 'romantic'],
    date: '2024-03-01',
    isNew: false,
    colors: ['#ffffff', '#f0f0f0'],
    sizes: ['S', 'M', 'L'],
    rating: 4.9,
    reviews: 17,
    inStock: true,
    stockCount: 1,
    deliveryTime: '4-5 days',
    isExclusive: true,
    season: 'Spring 2024',
    occasion: 'Bridal',
    material: 'French Lace',
    craftsmanship: 'Hand-appliqué',
    sustainability: 'Deadstock'
  },
  {
    id: 9,
    name: 'Gold Statement Necklace',
    designer: 'GashLuxe Jewelry',
    price: 450000,
    originalPrice: 650000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'Sale',
    category: 'accessories',
    subcategory: 'jewelry',
    tags: ['accessories', 'jewelry', 'statement'],
    date: '2024-03-01',
    isNew: false,
    colors: ['#ffd700'],
    sizes: ['ONE SIZE'],
    rating: 4.9,
    reviews: 56,
    inStock: true,
    stockCount: 15,
    deliveryTime: '1-2 days',
    isExclusive: false,
    season: 'Timeless',
    occasion: 'Any',
    material: 'Gold-plated',
    craftsmanship: 'Hand-finished',
    sustainability: 'Conflict-free'
  },
  {
    id: 10,
    name: 'Modern Traditional Wear',
    designer: 'Sheilah Gashumba',
    price: 2950000,
    originalPrice: 3450000,
    image: '/images/myboss19.jpeg', 
    hoverImage: getRandomImage(tallImages),
    badge: 'Cultural Heritage',
    category: 'cultural',
    subcategory: 'traditional',
    tags: ['cultural', 'traditional', 'ceremony'],
    date: '2024-03-20',
    isNew: true,
    colors: ['#ff1493', '#ffd700', '#800020'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 5.0,
    reviews: 14,
    inStock: true,
    stockCount: 3,
    deliveryTime: '5-7 days',
    isExclusive: true,
    season: 'Introduction Season',
    occasion: 'Traditional Ceremony',
    material: 'Silk & Cotton',
    craftsmanship: 'Hand-woven',
    sustainability: 'Supporting local artisans'
  },
  {
    id: 11,
    name: 'Kente Blazer',
    designer: 'Sheilah Gashumba',
    price: 2250000,
    originalPrice: 2650000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'African Heritage',
    category: 'daywear',
    subcategory: 'blazers',
    tags: ['cultural', 'daywear', 'statement'],
    date: '2024-03-15',
    isNew: true,
    colors: ['#ffd700', '#000000', '#008000'],
    sizes: ['S', 'M', 'L'],
    rating: 4.9,
    reviews: 9,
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
    id: 12,
    name: 'Peach Silk Jumpsuit',
    designer: 'GashLuxe',
    price: 1650000,
    originalPrice: 1950000,
    image: getRandomImage(shortImages),
    hoverImage: getRandomImage(shortImages),
    badge: 'Just In',
    category: 'daywear',
    subcategory: 'jumpsuits',
    tags: ['daywear', 'casual', 'elegant'],
    date: '2024-03-22',
    isNew: true,
    colors: ['#ffdab9', '#ffe5b4'],
    sizes: ['S', 'M', 'L'],
    rating: 4.7,
    reviews: 6,
    inStock: true,
    stockCount: 8,
    deliveryTime: '2-3 days',
    isExclusive: false,
    season: 'Spring 2024',
    occasion: 'Brunch',
    material: 'Silk charmeuse',
    craftsmanship: 'French seams',
    sustainability: 'Low-impact dye'
  }
];

// Categories with counts
const categories = [
  { id: 'all', name: 'All Products', icon: 'bi-grid', count: allProducts.length },
  { id: 'evening', name: 'Evening Gowns', icon: 'bi-gem', count: allProducts.filter(p => p.category === 'evening').length },
  { id: 'cocktail', name: 'Cocktail Dresses', icon: 'bi-cup-straw', count: allProducts.filter(p => p.category === 'cocktail').length },
  { id: 'daywear', name: 'Day Wear', icon: 'bi-sun', count: allProducts.filter(p => p.category === 'daywear').length },
  { id: 'accessories', name: 'Accessories', icon: 'bi-handbag', count: allProducts.filter(p => p.category === 'accessories').length },
  { id: 'cultural', name: 'Cultural Wear', icon: 'bi-tree', count: allProducts.filter(p => p.category === 'cultural').length },
];

// Designers
const designers = [
  { id: 'sheilah-gashumba', name: 'Sheilah Gashumba', count: allProducts.filter(p => p.designer === 'Sheilah Gashumba').length },
  { id: 'gashluxe-couture', name: 'GashLuxe Couture', count: allProducts.filter(p => p.designer === 'GashLuxe Couture').length },
  { id: 'gashluxe-accessories', name: 'GashLuxe Accessories', count: allProducts.filter(p => p.designer === 'GashLuxe Accessories').length },
  { id: 'gashluxe-footwear', name: 'GashLuxe Footwear', count: allProducts.filter(p => p.designer === 'GashLuxe Footwear').length },
  { id: 'gashluxe-jewelry', name: 'GashLuxe Jewelry', count: allProducts.filter(p => p.designer === 'GashLuxe Jewelry').length },
];

// Price ranges
const priceRanges = [
  { id: 'under-500k', name: 'Under 500k', min: 0, max: 500000, count: allProducts.filter(p => p.price < 500000).length },
  { id: '500k-1m', name: '500k - 1M', min: 500000, max: 1000000, count: allProducts.filter(p => p.price >= 500000 && p.price < 1000000).length },
  { id: '1m-2m', name: '1M - 2M', min: 1000000, max: 2000000, count: allProducts.filter(p => p.price >= 1000000 && p.price < 2000000).length },
  { id: '2m-3m', name: '2M - 3M', min: 2000000, max: 3000000, count: allProducts.filter(p => p.price >= 2000000 && p.price < 3000000).length },
  { id: '3m-plus', name: '3M+', min: 3000000, max: 10000000, count: allProducts.filter(p => p.price >= 3000000).length },
];

// Occasions
const occasions = [
  { id: 'black-tie', name: 'Black Tie', icon: 'bi-star', count: allProducts.filter(p => p.occasion === 'Black Tie' || p.occasion === 'Evening Event').length },
  { id: 'cocktail', name: 'Cocktail Party', icon: 'bi-cup', count: allProducts.filter(p => p.occasion === 'Cocktail Party' || p.occasion === 'Cocktail').length },
  { id: 'wedding', name: 'Wedding Guest', icon: 'bi-heart', count: allProducts.filter(p => p.occasion === 'Wedding Guest' || p.occasion === 'Bridal').length },
  { id: 'office', name: 'Office Wear', icon: 'bi-briefcase', count: allProducts.filter(p => p.occasion === 'Power Meeting' || p.occasion === 'Office').length },
  { id: 'cultural', name: 'Cultural Events', icon: 'bi-people', count: allProducts.filter(p => p.occasion === 'Traditional Ceremony' || p.occasion === 'Cultural Event').length },
  { id: 'casual', name: 'Casual', icon: 'bi-sun', count: allProducts.filter(p => p.occasion === 'Brunch' || p.occasion === 'Casual').length },
];

// Seasons
const seasons = [
  { id: 'spring-2024', name: 'Spring 2024', count: allProducts.filter(p => p.season === 'Spring 2024').length },
  { id: 'summer-2024', name: 'Summer 2024', count: allProducts.filter(p => p.season === 'Summer 2024').length },
  { id: 'fall-2024', name: 'Fall 2024', count: allProducts.filter(p => p.season === 'Fall 2024').length },
  { id: 'winter-2024', name: 'Winter 2024', count: allProducts.filter(p => p.season === 'Winter 2024').length },
  { id: 'heritage', name: 'Heritage', count: allProducts.filter(p => p.season === 'Heritage Collection').length },
  { id: 'timeless', name: 'Timeless', count: allProducts.filter(p => p.season === 'Timeless').length },
];

const Collection: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  // State
  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [compareList, setCompareList] = useState<number[]>([]);
  const [displayCount, setDisplayCount] = useState(12);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeFilters, setActiveFilters] = useState({
    categories: [] as string[],
    designers: [] as string[],
    priceRange: [0, 10000000] as [number, number],
    sizes: [] as string[],
    colors: [] as string[],
    occasion: '',
    season: '',
    inStock: false
  });

  // Parse URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (category) {
      setActiveCategory(category);
      setActiveFilters(prev => ({
        ...prev,
        categories: [category]
      }));
    }
  }, [location]);

  // Apply filters
  useEffect(() => {
    let filtered = [...allProducts];

    // Category filter
    if (activeFilters.categories.length > 0) {
      filtered = filtered.filter(p => activeFilters.categories.includes(p.category));
    }

    // Designer filter
    if (activeFilters.designers.length > 0) {
      filtered = filtered.filter(p => activeFilters.designers.includes(p.designer.toLowerCase().replace(/\s+/g, '-')));
    }

    // Price range filter
    filtered = filtered.filter(p => 
      p.price >= activeFilters.priceRange[0] && p.price <= activeFilters.priceRange[1]
    );

    // Size filter
    if (activeFilters.sizes.length > 0) {
      filtered = filtered.filter(p => 
        p.sizes.some(size => activeFilters.sizes.includes(size))
      );
    }

    // Color filter
    if (activeFilters.colors.length > 0) {
      filtered = filtered.filter(p => 
        p.colors.some(color => activeFilters.colors.includes(color))
      );
    }

    // Occasion filter
    if (activeFilters.occasion) {
      filtered = filtered.filter(p => 
        p.occasion.toLowerCase().includes(activeFilters.occasion.toLowerCase())
      );
    }

    // Season filter
    if (activeFilters.season) {
      filtered = filtered.filter(p => 
        p.season.toLowerCase().includes(activeFilters.season.toLowerCase())
      );
    }

    // Stock filter
    if (activeFilters.inStock) {
      filtered = filtered.filter(p => p.inStock);
    }

    // Apply sorting
    filtered = sortProducts(filtered, sortBy);
    
    setFilteredProducts(filtered);
    setDisplayCount(12);
  }, [activeFilters, sortBy]);

  // Sort products
  const sortProducts = (products: typeof allProducts, method: string) => {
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
      case 'name-asc':
        return [...products].sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return [...products].sort((a, b) => b.name.localeCompare(a.name));
      default:
        return products;
    }
  };

  // Handle filter change
  const handleFilterChange = (filters: any) => {
    setActiveFilters(prev => ({
      ...prev,
      ...filters
    }));
  };

  // Handle category click
  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (categoryId === 'all') {
      setActiveFilters(prev => ({ ...prev, categories: [] }));
      navigate('/collections');
    } else {
      setActiveFilters(prev => ({ ...prev, categories: [categoryId] }));
      navigate(`/collections?category=${categoryId}`);
    }
  };

  // Handle sort change
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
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
  };

  // Load more products
  const loadMore = () => {
    setDisplayCount(prev => Math.min(prev + 8, filteredProducts.length));
  };

  // Reset filters
  const resetFilters = () => {
    setActiveFilters({
      categories: [],
      designers: [],
      priceRange: [0, 10000000],
      sizes: [],
      colors: [],
      occasion: '',
      season: '',
      inStock: false
    });
    setActiveCategory('all');
    setSortBy('featured');
    navigate('/collections');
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
    <div className={styles.collection}>
      {/* Hero Banner */}
      <section className={styles.heroBanner}>
        <div className={styles.heroOverlay}></div>
        <div className="container">
          <motion.div 
            className={styles.heroContent}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className={styles.heroSubtitle}>THE GASHLUXE ARCHIVE</span>
            <h1 className={styles.heroTitle}>
              The Complete <span className={styles.textGradient}>Collection</span>
            </h1>
            <p className={styles.heroDescription}>
              Explore our curated selection of luxury pieces, from timeless classics to the latest arrivals
            </p>
            
            {/* Quick Stats */}
            <div className={styles.heroStats}>
              <div className={styles.heroStat}>
                <span className={styles.heroStatNumber}>{allProducts.length}+</span>
                <span className={styles.heroStatLabel}>Pieces</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.heroStatNumber}>{designers.length}</span>
                <span className={styles.heroStatLabel}>Designers</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.heroStatNumber}>{categories.length}</span>
                <span className={styles.heroStatLabel}>Categories</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Pills */}
      <section className={styles.categoryPillsSection}>
        <div className="container">
          <motion.div 
            className={styles.categoryPills}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {categories.map(cat => (
              <motion.button
                key={cat.id}
                className={`${styles.categoryPill} ${activeCategory === cat.id ? styles.active : ''}`}
                onClick={() => handleCategoryClick(cat.id)}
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
              {Object.values(activeFilters).flat().filter(Boolean).length > 0 && (
                <span className={styles.filterDot}></span>
              )}
            </motion.button>
            
            <div className={styles.mobileSort}>
              <i className="bi bi-arrow-down-up"></i>
              <select onChange={handleSortChange} value={sortBy}>
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="popular">Popular</option>
                <option value="rating">Top Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className={styles.contentGrid}>
            {/* Filter Sidebar - Desktop */}
            <motion.div 
              className={styles.filterSidebar}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <FilterSidebar 
                onFilterChange={handleFilterChange}
                categories={categories}
                designers={designers}
                priceRanges={priceRanges}
                occasions={occasions}
                seasons={seasons}
                activeFilters={activeFilters}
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
                  <div className={styles.drawerHeader}>
                    <h3>Filters</h3>
                    <button onClick={() => setMobileFilterOpen(false)}>
                      <i className="bi bi-x-lg"></i>
                    </button>
                  </div>
                  <FilterSidebar 
                    onFilterChange={handleFilterChange}
                    categories={categories}
                    designers={designers}
                    priceRanges={priceRanges}
                    occasions={occasions}
                    seasons={seasons}
                    activeFilters={activeFilters}
                    isMobile={true}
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
                transition={{ delay: 0.4 }}
              >
                <div className={styles.toolbarLeft}>
                  <div className={styles.resultsInfo}>
                    <i className="bi bi-grid"></i>
                    <span>
                      Showing <strong>{Math.min(displayCount, filteredProducts.length)}</strong> of{' '}
                      <strong>{filteredProducts.length}</strong> products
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
                      <option value="featured">Featured</option>
                      <option value="newest">Newest First</option>
                      <option value="popular">Most Popular</option>
                      <option value="rating">Highest Rated</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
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
                                <i className="bi bi-diamond-fill"></i>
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
                          {product.inStock && product.stockCount <= 5 && (
                            <div className={styles.stockIndicator}>
                              <span className={styles.stockDot}></span>
                              <span>Only {product.stockCount} left</span>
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
                                onClick={() => addToCart(product)}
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
                  <h3>No products found</h3>
                  <p>Try adjusting your filters to find what you're looking for.</p>
                  <motion.button 
                    className={styles.resetBtn}
                    onClick={resetFilters}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <i className="bi bi-arrow-repeat"></i>
                    Reset All Filters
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

      {/* Featured Designers */}
      <section className={styles.designersSection}>
        <div className="container">
          <motion.div 
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>
              <i className="bi bi-person-badge"></i>
              Featured Designers
            </h2>
            <p>Discover pieces from our talented designers</p>
          </motion.div>

          <motion.div 
            className={styles.designerGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {designers.map(designer => (
              <motion.div
                key={designer.id}
                variants={fadeInUp}
                className={styles.designerCard}
                whileHover={{ y: -10 }}
              >
                <div className={styles.designerAvatar}>
                  <i className="bi bi-person-circle"></i>
                </div>
                <h3>{designer.name}</h3>
                <p>{designer.count} pieces</p>
                <motion.button 
                  className={styles.designerBtn}
                  whileHover={{ x: 5 }}
                  onClick={() => {
                    setActiveFilters(prev => ({
                      ...prev,
                      designers: [designer.id]
                    }));
                  }}
                >
                  View Collection <i className="bi-arrow-right"></i>
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Shop by Occasion */}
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
            <p>Find the perfect outfit for your special moment</p>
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
                  onClick={() => {
                    setActiveFilters(prev => ({
                      ...prev,
                      occasion: occasion.id
                    }));
                  }}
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
                  <p>{season.count} pieces</p>
                  <motion.button 
                    className={styles.seasonalBtn}
                    whileHover={{ x: 5 }}
                    onClick={() => {
                      setActiveFilters(prev => ({
                        ...prev,
                        season: season.id
                      }));
                    }}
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
        products={allProducts.filter(p => compareList.includes(p.id))}
        onRemoveFromCompare={toggleCompare}
        formatUGX={formatUGX}
      />
    </div>
  );
};

export default Collection;