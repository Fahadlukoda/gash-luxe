// components/SearchModal/SearchModal.tsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import styles from './SearchModal.module.css';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Sample product data (in real app, this would come from an API)
const allProducts = [
  {
    id: 1,
    name: 'Midnight Sapphire Gown',
    designer: 'Sheilah Gashumba',
    category: 'evening',
    price: 2850000,
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Rose Gold Cocktail Dress',
    designer: 'GashLuxe Couture',
    category: 'cocktail',
    price: 1950000,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Champagne Sequin Jumpsuit',
    designer: 'Sheilah Gashumba',
    category: 'evening',
    price: 2250000,
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Emerald Velvet Blazer',
    designer: 'GashLuxe Couture',
    category: 'daywear',
    price: 1650000,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Diamond Mesh Bag',
    designer: 'GashLuxe Accessories',
    category: 'accessories',
    price: 890000,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Silk Peony Dress',
    designer: 'Sheilah Gashumba',
    category: 'cocktail',
    price: 2100000,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    name: 'Crystal Heels',
    designer: 'GashLuxe Footwear',
    category: 'accessories',
    price: 750000,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    name: 'Modern Gomesi',
    designer: 'Sheilah Gashumba',
    category: 'cultural',
    price: 2950000,
    image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 9,
    name: 'Kente Blazer',
    designer: 'Sheilah Gashumba',
    category: 'daywear',
    price: 2250000,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  }
];

// Categories for suggestions
const categories = [
  { name: 'Evening Gowns', slug: 'evening', count: 24 },
  { name: 'Cocktail Dresses', slug: 'cocktail', count: 18 },
  { name: 'Day Wear', slug: 'daywear', count: 15 },
  { name: 'Accessories', slug: 'accessories', count: 12 },
  { name: 'Cultural Wear', slug: 'cultural', count: 8 },
];

// Designers for suggestions
const designers = [
  { name: 'Sheilah Gashumba', slug: 'sheilah-gashumba', count: 24 },
  { name: 'GashLuxe Couture', slug: 'gashluxe-couture', count: 18 },
  { name: 'GashLuxe Accessories', slug: 'gashluxe-accessories', count: 15 },
  { name: 'GashLuxe Footwear', slug: 'gashluxe-footwear', count: 12 },
  { name: 'GashLuxe Jewelry', slug: 'gashluxe-jewelry', count: 8 },
];

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  // Search suggestions
  useEffect(() => {
    if (searchTerm.length < 2) {
      setSuggestions([]);
      return;
    }

    setIsLoading(true);

    // Simulate API call
    const timer = setTimeout(() => {
      const term = searchTerm.toLowerCase();
      
      // Search in products
      const productMatches = allProducts
        .filter(p => 
          p.name.toLowerCase().includes(term) || 
          p.designer.toLowerCase().includes(term)
        )
        .map(p => ({
          type: 'product',
          ...p
        }));

      // Search in categories
      const categoryMatches = categories
        .filter(c => c.name.toLowerCase().includes(term))
        .map(c => ({
          type: 'category',
          ...c
        }));

      // Search in designers
      const designerMatches = designers
        .filter(d => d.name.toLowerCase().includes(term))
        .map(d => ({
          type: 'designer',
          ...d
        }));

      setSuggestions([...productMatches, ...categoryMatches, ...designerMatches].slice(0, 8));
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Handle search submit
  const handleSearch = (term: string) => {
    if (!term.trim()) return;

    // Save to recent searches
    const updated = [term, ...recentSearches.filter(s => s !== term)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));

    // Close modal and navigate to search page
    onClose();
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion: any) => {
    if (suggestion.type === 'product') {
      navigate(`/product/${suggestion.id}`);
    } else if (suggestion.type === 'category') {
      navigate(`/collections/${suggestion.slug}`);
    } else if (suggestion.type === 'designer') {
      navigate(`/designers/${suggestion.slug}`);
    }
    onClose();
  };

  // Remove recent search
  const removeRecentSearch = (term: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = recentSearches.filter(s => s !== term);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  // Clear all recent searches
  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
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
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div 
            ref={modalRef}
            className={styles.modal}
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25 }}
          >
            <div className={styles.modalHeader}>
              <div className={styles.searchInputWrapper}>
                <i className="bi bi-search"></i>
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search for products, designers, categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchTerm)}
                  className={styles.searchInput}
                />
                {searchTerm && (
                  <button 
                    className={styles.clearBtn}
                    onClick={() => setSearchTerm('')}
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                )}
              </div>
              <button className={styles.closeBtn} onClick={onClose}>
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className={styles.modalContent}>
              {isLoading ? (
                <div className={styles.loading}>
                  <div className={styles.spinner}></div>
                  <p>Searching...</p>
                </div>
              ) : suggestions.length > 0 ? (
                <div className={styles.suggestions}>
                  {suggestions.map((suggestion, index) => (
                    <motion.div
                      key={index}
                      className={styles.suggestionItem}
                      onClick={() => handleSuggestionClick(suggestion)}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      {suggestion.type === 'product' && (
                        <>
                          <img src={suggestion.image} alt={suggestion.name} />
                          <div className={styles.suggestionInfo}>
                            <span className={styles.suggestionName}>{suggestion.name}</span>
                            <span className={styles.suggestionDesigner}>by {suggestion.designer}</span>
                            <span className={styles.suggestionPrice}>{formatUGX(suggestion.price)}</span>
                          </div>
                          <span className={styles.suggestionType}>Product</span>
                        </>
                      )}
                      {suggestion.type === 'category' && (
                        <>
                          <div className={styles.suggestionIcon}>
                            <i className="bi bi-grid"></i>
                          </div>
                          <div className={styles.suggestionInfo}>
                            <span className={styles.suggestionName}>{suggestion.name}</span>
                            <span className={styles.suggestionCount}>{suggestion.count} items</span>
                          </div>
                          <span className={styles.suggestionType}>Category</span>
                        </>
                      )}
                      {suggestion.type === 'designer' && (
                        <>
                          <div className={styles.suggestionIcon}>
                            <i className="bi bi-person-badge"></i>
                          </div>
                          <div className={styles.suggestionInfo}>
                            <span className={styles.suggestionName}>{suggestion.name}</span>
                            <span className={styles.suggestionCount}>{suggestion.count} pieces</span>
                          </div>
                          <span className={styles.suggestionType}>Designer</span>
                        </>
                      )}
                    </motion.div>
                  ))}
                  <div className={styles.viewAllResults}>
                    <button onClick={() => handleSearch(searchTerm)}>
                      View all results for "{searchTerm}"
                      <i className="bi-arrow-right"></i>
                    </button>
                  </div>
                </div>
              ) : searchTerm.length >= 2 ? (
                <div className={styles.noResults}>
                  <i className="bi bi-search"></i>
                  <h3>No results found</h3>
                  <p>We couldn't find anything matching "{searchTerm}"</p>
                  <div className={styles.suggestions}>
                    <h4>Try searching for:</h4>
                    <div className={styles.tryTerms}>
                      <button onClick={() => handleSearch('gown')}>Evening Gowns</button>
                      <button onClick={() => handleSearch('cocktail')}>Cocktail Dresses</button>
                      <button onClick={() => handleSearch('sheilah')}>Sheilah Gashumba</button>
                      <button onClick={() => handleSearch('accessories')}>Accessories</button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className={styles.initialState}>
                  {/* Recent Searches */}
                  {recentSearches.length > 0 && (
                    <div className={styles.recentSearches}>
                      <div className={styles.sectionHeader}>
                        <h3>
                          <i className="bi bi-clock-history"></i>
                          Recent Searches
                        </h3>
                        <button className={styles.clearAll} onClick={clearRecentSearches}>
                          Clear All
                        </button>
                      </div>
                      <div className={styles.recentList}>
                        {recentSearches.map((term, index) => (
                          <div 
                            key={index} 
                            className={styles.recentItem}
                            onClick={() => handleSearch(term)}
                          >
                            <i className="bi bi-clock"></i>
                            <span>{term}</span>
                            <button 
                              className={styles.removeRecent}
                              onClick={(e) => removeRecentSearch(term, e)}
                            >
                              <i className="bi bi-x"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Popular Searches */}
                  <div className={styles.popularSearches}>
                    <h3>
                      <i className="bi bi-fire"></i>
                      Popular Now
                    </h3>
                    <div className={styles.popularTags}>
                      <button onClick={() => handleSearch('evening gown')}>Evening Gowns</button>
                      <button onClick={() => handleSearch('wedding guest')}>Wedding Guest</button>
                      <button onClick={() => handleSearch('sheilah gashumba')}>Sheilah Gashumba</button>
                      <button onClick={() => handleSearch('crystal heels')}>Crystal Heels</button>
                      <button onClick={() => handleSearch('kente')}>Kente</button>
                      <button onClick={() => handleSearch('gomesi')}>Modern Gomesi</button>
                    </div>
                  </div>

                  {/* Categories */}
                  <div className={styles.popularCategories}>
                    <h3>
                      <i className="bi bi-grid"></i>
                      Shop Categories
                    </h3>
                    <div className={styles.categoryGrid}>
                      {categories.map(cat => (
                        <div 
                          key={cat.slug} 
                          className={styles.categoryCard}
                          onClick={() => {
                            onClose();
                            navigate(`/collections/${cat.slug}`);
                          }}
                        >
                          <span className={styles.categoryName}>{cat.name}</span>
                          <span className={styles.categoryCount}>{cat.count} items</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Trending Products */}
                  <div className={styles.trendingProducts}>
                    <h3>
                      <i className="bi bi-star"></i>
                      Trending Now
                    </h3>
                    <div className={styles.trendingGrid}>
                      {allProducts.slice(0, 4).map(product => (
                        <div 
                          key={product.id} 
                          className={styles.trendingCard}
                          onClick={() => {
                            onClose();
                            navigate(`/product/${product.id}`);
                          }}
                        >
                          <img src={product.image} alt={product.name} />
                          <div className={styles.trendingInfo}>
                            <span className={styles.trendingName}>{product.name}</span>
                            <span className={styles.trendingPrice}>{formatUGX(product.price)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;