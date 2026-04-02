// pages/Designers.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import styles from './Designers.module.css';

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

// Designers data
const designersData = [
  {
    id: 'sheilah-gashumba',
    name: 'Sheilah Gashumba',
    title: 'Founder & Creative Director',
    bio: 'A visionary in African luxury fashion, Sheilah Gashumba brings together traditional craftsmanship with contemporary design. Her collections celebrate African heritage while pushing the boundaries of modern couture.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    signature: 'Cultural Fusion',
    collections: 12,
    yearsActive: 5,
    pieces: 48,
    followers: '125K',
    rating: 4.9,
    featured: true,
    signaturePieces: [
      {
        id: 101,
        name: 'Modern Gomesi',
        image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 2950000
      },
      {
        id: 102,
        name: 'Kente Blazer',
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 2250000
      },
      {
        id: 103,
        name: 'Midnight Gown',
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 2850000
      }
    ],
    awards: [
      'African Fashion Award 2023',
      'Young Designer of the Year 2022',
      'Cultural Preservation Award 2024'
    ],
    social: {
      instagram: '@sheilahgashumba',
      twitter: '@sheilahg',
      facebook: 'sheilah.gashumba'
    }
  },
  {
    id: 'gashluxe-couture',
    name: 'GashLuxe Couture',
    title: 'Luxury Evening Wear',
    bio: 'Specializing in red carpet elegance, GashLuxe Couture creates show-stopping pieces that blend European tailoring with African aesthetics. Each piece is meticulously crafted for the modern woman who demands perfection.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    signature: 'Evening Elegance',
    collections: 8,
    yearsActive: 4,
    pieces: 32,
    followers: '89K',
    rating: 4.8,
    featured: true,
    signaturePieces: [
      {
        id: 201,
        name: 'Rose Gold Dress',
        image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 1950000
      },
      {
        id: 202,
        name: 'Emerald Blazer',
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 1650000
      },
      {
        id: 203,
        name: 'Sapphire Dress',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 2250000
      }
    ],
    awards: [
      'Best Evening Wear 2023',
      'Luxury Design Award 2022'
    ],
    social: {
      instagram: '@gashluxecouture',
      twitter: '@gashluxe_c',
      facebook: 'gashluxe.couture'
    }
  },
  {
    id: 'gashluxe-accessories',
    name: 'GashLuxe Accessories',
    title: 'Statement Accessories',
    bio: 'From crystal-embellished bags to statement jewelry, GashLuxe Accessories adds the perfect finishing touch to any outfit. Each piece is designed to turn heads and spark conversations.',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    signature: 'Bold Statements',
    collections: 6,
    yearsActive: 3,
    pieces: 45,
    followers: '67K',
    rating: 4.9,
    featured: true,
    signaturePieces: [
      {
        id: 301,
        name: 'Crystal Mesh Bag',
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 890000
      },
      {
        id: 302,
        name: 'Gold Necklace',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 450000
      },
      {
        id: 303,
        name: 'Pearl Heels',
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 750000
      }
    ],
    awards: [
      'Accessory Designer 2023',
      'Best Jewelry Collection 2022'
    ],
    social: {
      instagram: '@gashluxeacc',
      twitter: '@gashluxe_a',
      facebook: 'gashluxe.accessories'
    }
  },
  {
    id: 'gashluxe-footwear',
    name: 'GashLuxe Footwear',
    title: 'Luxury Shoes',
    bio: 'Walking in elegance, GashLuxe Footwear creates shoes that combine comfort with couture. From crystal heels to elegant flats, every pair is designed to make you feel like royalty.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    signature: 'Walk in Luxury',
    collections: 5,
    yearsActive: 3,
    pieces: 28,
    followers: '45K',
    rating: 4.7,
    featured: false,
    signaturePieces: [
      {
        id: 401,
        name: 'Crystal Heels',
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 750000
      },
      {
        id: 402,
        name: 'Gold Sandals',
        image: 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 550000
      },
      {
        id: 403,
        name: 'Embellished Flats',
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 480000
      }
    ],
    awards: [
      'Best Footwear Design 2023'
    ],
    social: {
      instagram: '@gashluxefoot',
      twitter: '@gashluxe_f',
      facebook: 'gashluxe.footwear'
    }
  },
  {
    id: 'gashluxe-jewelry',
    name: 'GashLuxe Jewelry',
    title: 'Fine Jewelry',
    bio: 'Inspired by African heritage and modern elegance, GashLuxe Jewelry creates pieces that become family heirlooms. Each piece tells a story of craftsmanship and timeless beauty.',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    signature: 'Timeless Beauty',
    collections: 7,
    yearsActive: 4,
    pieces: 52,
    followers: '78K',
    rating: 4.9,
    featured: true,
    signaturePieces: [
      {
        id: 501,
        name: 'Gold Necklace',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 450000
      },
      {
        id: 502,
        name: 'Diamond Earrings',
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 890000
      },
      {
        id: 503,
        name: 'Pearl Bracelet',
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 350000
      }
    ],
    awards: [
      'Jewelry Designer of the Year 2023',
      'Craftsmanship Award 2022'
    ],
    social: {
      instagram: '@gashluxejewelry',
      twitter: '@gashluxe_j',
      facebook: 'gashluxe.jewelry'
    }
  },
  {
    id: 'gashluxe-resort',
    name: 'GashLuxe Resort',
    title: 'Vacation & Resort Wear',
    bio: 'Effortless elegance for your dream vacation. GashLuxe Resort creates pieces that transition seamlessly from beach to dinner, combining comfort with luxury.',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    signature: 'Vacation Elegance',
    collections: 4,
    yearsActive: 2,
    pieces: 22,
    followers: '34K',
    rating: 4.6,
    featured: false,
    signaturePieces: [
      {
        id: 601,
        name: 'Coral Dress',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 1450000
      },
      {
        id: 602,
        name: 'Linen Jumpsuit',
        image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 1250000
      },
      {
        id: 603,
        name: 'Beach Cover-up',
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 650000
      }
    ],
    awards: [],
    social: {
      instagram: '@gashluxeresort',
      twitter: '@gashluxe_r',
      facebook: 'gashluxe.resort'
    }
  }
];

// Categories/Design styles
const designStyles = [
  { id: 'cultural', name: 'Cultural Fusion', count: 24, icon: 'bi-tree' },
  { id: 'evening', name: 'Evening Elegance', count: 32, icon: 'bi-gem' },
  { id: 'contemporary', name: 'Contemporary', count: 28, icon: 'bi-brush' },
  { id: 'minimalist', name: 'Minimalist', count: 16, icon: 'bi-circle' },
  { id: 'bold', name: 'Bold Statements', count: 22, icon: 'bi-stars' },
  { id: 'classic', name: 'Classic', count: 19, icon: 'bi-clock-history' }
];

const Designers: React.FC = () => {
  const navigate = useNavigate();
  const [selectedDesigner, setSelectedDesigner] = useState<any>(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredDesigners, setFilteredDesigners] = useState(designersData);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter designers based on search and filter
  useEffect(() => {
    let filtered = [...designersData];
    
    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(d => 
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.bio.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply filter
    if (activeFilter === 'featured') {
      filtered = filtered.filter(d => d.featured);
    } else if (activeFilter === 'top-rated') {
      filtered = filtered.sort((a, b) => b.rating - a.rating);
    } else if (activeFilter === 'most-pieces') {
      filtered = filtered.sort((a, b) => b.pieces - a.pieces);
    }
    
    setFilteredDesigners(filtered);
  }, [searchQuery, activeFilter]);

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
    <div className={styles.designers}>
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
            <span className={styles.heroSubtitle}>THE CREATORS</span>
            <h1 className={styles.heroTitle}>
              Meet Our <span className={styles.textGradient}>Designers</span>
            </h1>
            <p className={styles.heroDescription}>
              Visionary talents behind GashLuxe's exceptional collections, 
              blending tradition with contemporary luxury
            </p>

            {/* Search Bar */}
            <div className={styles.searchContainer}>
              <i className="bi bi-search"></i>
              <input 
                type="text" 
                placeholder="Search designers by name, style, or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
              />
            </div>

            {/* Stats */}
            <div className={styles.heroStats}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>{designersData.length}</span>
                <span className={styles.statLabel}>Designers</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>42</span>
                <span className={styles.statLabel}>Collections</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>227</span>
                <span className={styles.statLabel}>Pieces</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>15</span>
                <span className={styles.statLabel}>Awards</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className={styles.filterSection}>
        <div className="container">
          <div className={styles.filterBar}>
            <div className={styles.filterTabs}>
              <button 
                className={`${styles.filterTab} ${activeFilter === 'all' ? styles.active : ''}`}
                onClick={() => setActiveFilter('all')}
              >
                All Designers
              </button>
              <button 
                className={`${styles.filterTab} ${activeFilter === 'featured' ? styles.active : ''}`}
                onClick={() => setActiveFilter('featured')}
              >
                Featured
              </button>
              <button 
                className={`${styles.filterTab} ${activeFilter === 'top-rated' ? styles.active : ''}`}
                onClick={() => setActiveFilter('top-rated')}
              >
                Top Rated
              </button>
              <button 
                className={`${styles.filterTab} ${activeFilter === 'most-pieces' ? styles.active : ''}`}
                onClick={() => setActiveFilter('most-pieces')}
              >
                Most Pieces
              </button>
            </div>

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
        </div>
      </section>

      {/* Designers Grid */}
      <section className={styles.designersSection}>
        <div className="container">
          <motion.div 
            className={`${styles.designersGrid} ${viewMode === 'list' ? styles.listView : ''}`}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence mode="wait">
              {filteredDesigners.map((designer) => (
                <motion.div
                  key={designer.id}
                  variants={fadeInUp}
                  layout
                  className={styles.designerCardWrapper}
                >
                  <div 
                    className={`${styles.designerCard} card-5d`}
                    onClick={() => setSelectedDesigner(designer)}
                  >
                    {/* Cover Image */}
                    <div className={styles.designerCover}>
                      <img src={designer.coverImage} alt={designer.name} />
                      {designer.featured && (
                        <span className={styles.featuredBadge}>
                          <i className="bi bi-star-fill"></i>
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Profile Image */}
                    <div className={styles.designerProfile}>
                      <img src={designer.image} alt={designer.name} />
                    </div>

                    {/* Info */}
                    <div className={styles.designerInfo}>
                      <h3 className={styles.designerName}>{designer.name}</h3>
                      <p className={styles.designerTitle}>{designer.title}</p>
                      
                      <div className={styles.designerStats}>
                        <div className={styles.stat}>
                          <i className="bi bi-collection"></i>
                          <span>{designer.collections} collections</span>
                        </div>
                        <div className={styles.stat}>
                          <i className="bi bi-tag"></i>
                          <span>{designer.pieces} pieces</span>
                        </div>
                        <div className={styles.stat}>
                          <i className="bi bi-star"></i>
                          <span>{designer.rating}</span>
                        </div>
                      </div>

                      <p className={styles.designerBio}>{designer.bio.substring(0, 120)}...</p>

                      {/* Signature Style */}
                      <div className={styles.signatureStyle}>
                        <span className={styles.signatureLabel}>Signature:</span>
                        <span className={styles.signatureValue}>{designer.signature}</span>
                      </div>

                      {/* Awards Preview */}
                      {designer.awards.length > 0 && (
                        <div className={styles.awardsPreview}>
                          <i className="bi bi-trophy"></i>
                          <span>{designer.awards[0]}</span>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className={styles.cardActions}>
                        <motion.button 
                          className={styles.viewCollectionBtn}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/collections?designer=${designer.id}`);
                          }}
                        >
                          View Collection
                          <i className="bi-arrow-right"></i>
                        </motion.button>
                        <motion.button 
                          className={styles.followBtn}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <i className="bi bi-plus"></i>
                          Follow
                        </motion.button>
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
          {filteredDesigners.length === 0 && (
            <motion.div 
              className={styles.emptyState}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className={styles.emptyStateIcon}>
                <i className="bi bi-person-x"></i>
              </div>
              <h3>No designers found</h3>
              <p>Try adjusting your search or filter to find what you're looking for.</p>
              <motion.button 
                className={styles.resetBtn}
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="bi bi-arrow-repeat"></i>
                Reset Filters
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Design Styles Section */}
      <section className={styles.stylesSection}>
        <div className="container">
          <motion.div 
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>
              <i className="bi bi-brush"></i>
              Design Styles
            </h2>
            <p>Explore our designers' unique aesthetics</p>
          </motion.div>

          <motion.div 
            className={styles.stylesGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {designStyles.map(style => (
              <motion.div
                key={style.id}
                variants={fadeInUp}
                className={styles.styleCard}
                whileHover={{ y: -10 }}
                onClick={() => {
                  setSearchQuery(style.name);
                }}
              >
                <div className={styles.styleIcon}>
                  <i className={style.icon}></i>
                </div>
                <h3>{style.name}</h3>
                <p>{style.count} pieces</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Designer Spotlight */}
      {designersData.filter(d => d.featured).length > 0 && (
        <section className={styles.spotlightSection}>
          <div className="container">
            <motion.div 
              className={styles.sectionHeader}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2>
                <i className="bi bi-star"></i>
                Designer Spotlight
              </h2>
              <p>Meet our featured creators</p>
            </motion.div>

            <div className={styles.spotlightGrid}>
              {designersData.filter(d => d.featured).slice(0, 2).map(designer => (
                <motion.div
                  key={designer.id}
                  className={styles.spotlightCard}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  onClick={() => setSelectedDesigner(designer)}
                >
                  <div className={styles.spotlightImage}>
                    <img src={designer.image} alt={designer.name} />
                  </div>
                  <div className={styles.spotlightContent}>
                    <span className={styles.spotlightBadge}>Featured Designer</span>
                    <h3>{designer.name}</h3>
                    <p className={styles.spotlightTitle}>{designer.title}</p>
                    <p className={styles.spotlightBio}>{designer.bio}</p>
                    
                    <div className={styles.spotlightStats}>
                      <div className={styles.spotlightStat}>
                        <span className={styles.spotlightStatValue}>{designer.collections}</span>
                        <span className={styles.spotlightStatLabel}>Collections</span>
                      </div>
                      <div className={styles.spotlightStat}>
                        <span className={styles.spotlightStatValue}>{designer.pieces}</span>
                        <span className={styles.spotlightStatLabel}>Pieces</span>
                      </div>
                      <div className={styles.spotlightStat}>
                        <span className={styles.spotlightStatValue}>{designer.followers}</span>
                        <span className={styles.spotlightStatLabel}>Followers</span>
                      </div>
                    </div>

                    <motion.button 
                      className={styles.spotlightBtn}
                      whileHover={{ x: 5 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/collections?designer=${designer.id}`);
                      }}
                    >
                      Explore Collection <i className="bi-arrow-right"></i>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Become a Designer CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <motion.div 
            className={styles.ctaCard}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.ctaContent}>
              <h2>Are You a Designer?</h2>
              <p>Join GashLuxe and showcase your talent to luxury fashion lovers across Africa</p>
              <motion.button 
                className={styles.ctaBtn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Apply Now
                <i className="bi-arrow-right"></i>
              </motion.button>
            </div>
            <div className={styles.ctaImage}>
              <img src="https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Designer" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Designer Detail Modal */}
      <AnimatePresence>
        {selectedDesigner && (
          <>
            <motion.div 
              className={styles.modalOverlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDesigner(null)}
            />
            <motion.div 
              className={styles.designerModal}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              transition={{ type: 'spring', damping: 25 }}
            >
              <button 
                className={styles.modalClose}
                onClick={() => setSelectedDesigner(null)}
              >
                <i className="bi bi-x-lg"></i>
              </button>

              <div className={styles.modalContent}>
                <div className={styles.modalLeft}>
                  <img src={selectedDesigner.image} alt={selectedDesigner.name} className={styles.modalImage} />
                  <div className={styles.modalSocial}>
                    <a href="#" className={styles.socialLink}>
                      <i className="bi bi-instagram"></i>
                    </a>
                    <a href="#" className={styles.socialLink}>
                      <i className="bi bi-twitter-x"></i>
                    </a>
                    <a href="#" className={styles.socialLink}>
                      <i className="bi bi-facebook"></i>
                    </a>
                  </div>
                </div>

                <div className={styles.modalRight}>
                  <h2 className={styles.modalName}>{selectedDesigner.name}</h2>
                  <p className={styles.modalTitle}>{selectedDesigner.title}</p>
                  
                  <p className={styles.modalBio}>{selectedDesigner.bio}</p>

                  <div className={styles.modalStats}>
                    <div className={styles.modalStat}>
                      <span className={styles.modalStatValue}>{selectedDesigner.collections}</span>
                      <span className={styles.modalStatLabel}>Collections</span>
                    </div>
                    <div className={styles.modalStat}>
                      <span className={styles.modalStatValue}>{selectedDesigner.pieces}</span>
                      <span className={styles.modalStatLabel}>Pieces</span>
                    </div>
                    <div className={styles.modalStat}>
                      <span className={styles.modalStatValue}>{selectedDesigner.yearsActive}</span>
                      <span className={styles.modalStatLabel}>Years Active</span>
                    </div>
                  </div>

                  <div className={styles.modalSignature}>
                    <span className={styles.signatureLabel}>Signature Style:</span>
                    <span className={styles.signatureValue}>{selectedDesigner.signature}</span>
                  </div>

                  {selectedDesigner.awards.length > 0 && (
                    <div className={styles.modalAwards}>
                      <h4>
                        <i className="bi bi-trophy"></i>
                        Awards & Recognition
                      </h4>
                      <ul>
                        {selectedDesigner.awards.map((award: string, index: number) => (
                          <li key={index}>{award}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className={styles.modalSignaturePieces}>
                    <h4>Signature Pieces</h4>
                    <div className={styles.signaturePiecesGrid}>
                      {selectedDesigner.signaturePieces.map((piece: any) => (
                        <div 
                          key={piece.id} 
                          className={styles.signaturePiece}
                          onClick={() => navigate(`/product/${piece.id}`)}
                        >
                          <img src={piece.image} alt={piece.name} />
                          <div className={styles.signaturePieceInfo}>
                            <span className={styles.signaturePieceName}>{piece.name}</span>
                            <span className={styles.signaturePiecePrice}>{formatUGX(piece.price)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={styles.modalActions}>
                    <motion.button 
                      className={styles.modalViewCollection}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setSelectedDesigner(null);
                        navigate(`/collections?designer=${selectedDesigner.id}`);
                      }}
                    >
                      View Full Collection
                      <i className="bi-arrow-right"></i>
                    </motion.button>
                    <motion.button 
                      className={styles.modalFollow}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <i className="bi bi-plus"></i>
                      Follow Designer
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Designers;