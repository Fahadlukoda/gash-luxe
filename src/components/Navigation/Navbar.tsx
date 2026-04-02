// components/Navigation/Navbar.tsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';
import SearchModal from '../SearchModal/SearchModal';

// Add proper type definitions
interface DropdownItem {
  name: string;
  path: string;
  icon: string;
}

interface NavItem {
  id: string;
  name: string;
  path: string;
  icon: string;
  badge?: string;
  dropdown?: DropdownItem[];
}

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  // Close mobile menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 991) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Navigation items with proper typing
  const navItems: NavItem[] = [
    { 
      id: 'home',
      name: 'Home', 
      path: '/',
      icon: 'bi-house-door'
    },
    { 
      id: 'new',
      name: 'New Arrivals', 
      path: '/new-arrivals',
      icon: 'bi-stars',
      badge: 'Hot'
    },
    { 
      id: 'collections',
      name: 'Collections', 
      path: '/collections',
      icon: 'bi-grid',
      dropdown: [
        { name: 'Evening Gowns', path: '/collections/evening-gowns', icon: 'bi-gem' },
        { name: 'Cocktail Dresses', path: '/collections/cocktail', icon: 'bi-cup-straw' },
        { name: 'Day Wear', path: '/collections/day-wear', icon: 'bi-sun' },
        { name: 'Accessories', path: '/collections/accessories', icon: 'bi-handbag' },
      ]
    },
    { 
      id: 'designers',
      name: 'Designers', 
      path: '/designers',
      icon: 'bi-pencil',
      dropdown: [
        { name: 'All Designers', path: '/designers', icon: 'bi-people' },
        { name: 'Featured', path: '/designers?filter=featured', icon: 'bi-star' },
        { name: 'Emerging', path: '/designers?filter=emerging', icon: 'bi-flower1' },
        { name: 'Collaborations', path: '/designers?filter=collaborations', icon: 'bi-people' },
      ]
    },
    { 
      id: 'lookbook',
      name: 'Lookbook', 
      path: '/lookbook',
      icon: 'bi-camera'
    },
    { 
      id: 'sale',
      name: 'Sale', 
      path: '/sale',
      icon: 'bi-tag',
      badge: '-30%'
    },
  ];

  // Check if link is active
  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    if (path.includes('?')) {
      const [basePath, query] = path.split('?');
      return location.pathname === basePath && location.search.includes(query);
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
        <div className="container-fluid px-4 px-lg-5">
          <div className={styles.navbarContainer}>
            
            {/* Premium Logo */}
            <div className={styles.logoWrapper}>
              <Link to="/" className={styles.logo}>
                <img 
                  src="/images/invisibleGash.png" 
                  alt="GASH LUXE" 
                  className={styles.logoImage}
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className={styles.navLinks}>
              {navItems.map((item) => (
                <div 
                  key={item.id}
                  className={styles.navItem}
                  onMouseEnter={() => setActiveDropdown(item.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {item.dropdown ? (
                    <>
                      <Link 
                        to={item.path}
                        className={`${styles.navLink} ${isActive(item.path) ? styles.active : ''}`}
                      >
                        <i className={`${item.icon} me-2`}></i>
                        <span className="font-light">{item.name}</span>
                        {item.badge && (
                          <span className={styles.navBadge}>{item.badge}</span>
                        )}
                        <i className="bi-chevron-down ms-2"></i>
                      </Link>
                      
                      {/* Premium Dropdown Menu */}
                      {activeDropdown === item.id && (
                        <div className={styles.dropdown}>
                          <div className={styles.dropdownGrid}>
                            {item.dropdown.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.path}
                                to={dropdownItem.path}
                                className={styles.dropdownItem}
                                onClick={() => setActiveDropdown(null)}
                              >
                                <i className={`${dropdownItem.icon} me-2`}></i>
                                <span className="font-light">{dropdownItem.name}</span>
                                <i className="bi-arrow-right-short"></i>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <Link 
                      to={item.path}
                      className={`${styles.navLink} ${isActive(item.path) ? styles.active : ''}`}
                    >
                      <i className={`${item.icon} me-2`}></i>
                      <span className="font-light">{item.name}</span>
                      {item.badge && (
                        <span className={styles.navBadge}>{item.badge}</span>
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Premium Action Icons */}
            <div className={styles.actionIcons}>
              {/* Search Button */}
              <button 
                className={`${styles.iconButton} ${styles.searchBtn}`}
                aria-label="Search"
                onClick={() => setIsSearchOpen(true)}
              >
                <i className="bi-search"></i>
              </button>
              
              {/* Account Button */}
              <button 
                className={styles.iconButton}
                aria-label="Account"
                onClick={() => navigate('/account')}
              >
                <i className="bi-person"></i>
              </button>
              
              {/* Cart Button */}
              <div className={styles.cartWrapper}>
                <button 
                  className={styles.iconButton} 
                  aria-label="Shopping Bag"
                  onClick={() => navigate('/cart')}
                >
                  <i className="bi-bag"></i>
                  <span className={styles.cartCount}>2</span>
                </button>
              </div>

              {/* Mobile Menu Toggle */}
              <button 
                className={`${styles.mobileMenuToggle} d-lg-none`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Menu"
              >
                <i className={`bi ${isMobileMenuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
              </button>
            </div>
          </div>

          {/* Premium Mobile Menu */}
          {isMobileMenuOpen && (
            <div className={styles.mobileMenu}>
              <div className={styles.mobileMenuContent}>
                {navItems.map((item) => (
                  <div key={item.id}>
                    {item.dropdown ? (
                      <>
                        <div className={styles.mobileMenuItem}>
                          <Link 
                            to={item.path}
                            className={styles.mobileMenuLink}
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            <i className={`${item.icon} me-2`}></i>
                            <span className="font-light">{item.name}</span>
                            {item.badge && (
                              <span className={styles.navBadge}>{item.badge}</span>
                            )}
                          </Link>
                          <button 
                            className={styles.mobileDropdownToggle}
                            onClick={() => setActiveDropdown(activeDropdown === item.id ? null : item.id)}
                            aria-label="Toggle Dropdown"
                          >
                            <i className={`bi ${activeDropdown === item.id ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                          </button>
                        </div>
                        
                        {activeDropdown === item.id && (
                          <div className={styles.mobileDropdown}>
                            {item.dropdown.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.path}
                                to={dropdownItem.path}
                                className={styles.mobileDropdownItem}
                                onClick={() => {
                                  setActiveDropdown(null);
                                  setIsMobileMenuOpen(false);
                                }}
                              >
                                <i className={`${dropdownItem.icon} me-2`}></i>
                                <span className="font-light">{dropdownItem.name}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link 
                        to={item.path}
                        className={styles.mobileMenuLink}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <i className={`${item.icon} me-2`}></i>
                        <span className="font-light">{item.name}</span>
                        {item.badge && (
                          <span className={styles.navBadge}>{item.badge}</span>
                        )}
                      </Link>
                    )}
                  </div>
                ))}

                {/* Mobile Search Option */}
                <div className={styles.mobileSearchSection}>
                  <button 
                    className={styles.mobileSearchBtn}
                    onClick={() => {
                      setIsSearchOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <i className="bi-search me-2"></i>
                    <span>Search</span>
                  </button>
                </div>

                {/* Mobile Account Options */}
                <div className={styles.mobileAccountSection}>
                  <Link 
                    to="/account" 
                    className={styles.mobileAccountLink}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <i className="bi-person me-2"></i>
                    <span>My Account</span>
                  </Link>
                  <Link 
                    to="/cart" 
                    className={styles.mobileAccountLink}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <i className="bi-bag me-2"></i>
                    <span>Cart (2)</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Search Modal */}
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />
    </>
  );
};

export default Navbar;