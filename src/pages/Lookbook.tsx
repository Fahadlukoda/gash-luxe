// pages/Lookbook.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import styles from './Lookbook.module.css';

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

// Lookbook stories data
const lookbookStories = [
  {
    id: 'urban-nights',
    title: 'Urban Nights',
    subtitle: 'Evening Elegance for the Modern Woman',
    description: 'Glittering city lights meet sophisticated silhouettes in this collection of evening wear designed for the woman who commands attention after dark.',
    season: 'Fall/Winter 2024',
    coverImage: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    colorPalette: ['#1a0f1a', '#ff1493', '#ffd700', '#c0c0c0'],
    looks: [
      {
        id: 1001,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        products: [
          { id: 1, name: 'Midnight Gown', price: 2850000, designer: 'Sheilah Gashumba' },
          { id: 5, name: 'Diamond Clutch', price: 890000, designer: 'GashLuxe Accessories' },
          { id: 7, name: 'Crystal Heels', price: 750000, designer: 'GashLuxe Footwear' }
        ]
      },
      {
        id: 1002,
        image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        products: [
          { id: 3, name: 'Champagne Jumpsuit', price: 2250000, designer: 'Sheilah Gashumba' },
          { id: 9, name: 'Gold Necklace', price: 450000, designer: 'GashLuxe Jewelry' }
        ]
      },
      {
        id: 1003,
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        products: [
          { id: 8, name: 'Ivory Lace Gown', price: 3250000, designer: 'Sheilah Gashumba' },
          { id: 301, name: 'Pearl Earrings', price: 350000, designer: 'GashLuxe Jewelry' }
        ]
      }
    ]
  },
  {
    id: 'garden-party',
    title: 'Garden Party',
    subtitle: 'Whimsical Elegance for Daytime Affairs',
    description: 'Floral prints, soft silhouettes, and romantic details define this collection perfect for afternoon soirees and garden celebrations.',
    season: 'Spring/Summer 2024',
    coverImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    colorPalette: ['#ffb6c1', '#ffdab9', '#90ee90', '#ffe5b4'],
    looks: [
      {
        id: 2001,
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        products: [
          { id: 110, name: 'Coral Resort Dress', price: 1450000, designer: 'GashLuxe Resort' },
          { id: 302, name: 'Straw Hat', price: 250000, designer: 'GashLuxe Accessories' }
        ]
      },
      {
        id: 2002,
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        products: [
          { id: 112, name: 'Peach Silk Jumpsuit', price: 1650000, designer: 'GashLuxe' },
          { id: 303, name: 'Woven Bag', price: 380000, designer: 'GashLuxe Accessories' }
        ]
      }
    ]
  },
  {
    id: 'power-suiting',
    title: 'Power Suiting',
    subtitle: 'Command Attention in the Boardroom',
    description: 'Sharp tailoring, bold shoulders, and confident silhouettes for the woman who leads. Where professionalism meets luxury.',
    season: 'Fall/Winter 2024',
    coverImage: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    colorPalette: ['#2c1a2c', '#4169e1', '#708090', '#000000'],
    looks: [
      {
        id: 3001,
        image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        products: [
          { id: 4, name: 'Emerald Blazer', price: 1650000, designer: 'GashLuxe Couture' },
          { id: 102, name: 'Gold Blazer', price: 1950000, designer: 'GashLuxe Couture' }
        ]
      },
      {
        id: 3002,
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        products: [
          { id: 11, name: 'Kente Blazer', price: 2250000, designer: 'Sheilah Gashumba' },
          { id: 102, name: 'Silk Blouse', price: 650000, designer: 'GashLuxe' }
        ]
      }
    ]
  },
  {
    id: 'cultural-heritage',
    title: 'Cultural Heritage',
    subtitle: 'Celebrating African Identity Through Fashion',
    description: 'A tribute to traditional craftsmanship reimagined for the modern wardrobe. Each piece tells a story of heritage and pride.',
    season: 'Heritage Collection',
    coverImage: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    colorPalette: ['#ffd700', '#8b4513', '#800020', '#006400'],
    looks: [
      {
        id: 4001,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        products: [
          { id: 10, name: 'Modern Gomesi', price: 2950000, designer: 'Sheilah Gashumba' },
          { id: 11, name: 'Kente Blazer', price: 2250000, designer: 'Sheilah Gashumba' }
        ]
      },
      {
        id: 4002,
        image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        products: [
          { id: 106, name: 'Kitenge Dress', price: 1950000, designer: 'Sheilah Gashumba' },
          { id: 501, name: 'Beaded Necklace', price: 280000, designer: 'GashLuxe Jewelry' }
        ]
      }
    ]
  },
  {
    id: 'weekend-escape',
    title: 'Weekend Escape',
    subtitle: 'Luxury Resort Wear for the Jet Set',
    description: 'Effortless pieces that transition from poolside to dinner. Designed for the woman who vacations in style.',
    season: 'Resort 2024',
    coverImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    colorPalette: ['#ff7f50', '#40e0d0', '#f5f5dc', '#ffe5b4'],
    looks: [
      {
        id: 5001,
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        products: [
          { id: 110, name: 'Coral Dress', price: 1450000, designer: 'GashLuxe Resort' },
          { id: 602, name: 'Linen Jumpsuit', price: 1250000, designer: 'GashLuxe Resort' }
        ]
      }
    ]
  }
];

// Campaign videos
const campaignVideos = [
  {
    id: 1,
    title: 'Urban Nights - Campaign Film',
    thumbnail: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    duration: '2:30'
  },
  {
    id: 2,
    title: 'Behind the Scenes with Sheilah Gashumba',
    thumbnail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    duration: '4:15'
  }
];

// Celebrity features
const celebrityFeatures = [
  {
    id: 1,
    name: 'Naomi Campbell',
    event: 'Vanity Fair Oscars Party',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    look: 'Midnight Sapphire Gown'
  },
  {
    id: 2,
    name: 'Lupita Nyong\'o',
    event: 'BAFTA Awards',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    look: 'Modern Gomesi'
  }
];

const Lookbook: React.FC = () => {
  const navigate = useNavigate();
  const [activeStory, setActiveStory] = useState<any>(null);
  const [selectedLook, setSelectedLook] = useState<any>(null);
  const [activeSeason, setActiveSeason] = useState('all');

  // Seasons filter
  const seasons = ['all', 'Spring/Summer 2024', 'Fall/Winter 2024', 'Resort 2024', 'Heritage Collection'];

  // Filter stories by season
  const filteredStories = activeSeason === 'all' 
    ? lookbookStories 
    : lookbookStories.filter(story => story.season === activeSeason);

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
    <div className={styles.lookbook}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}></div>
        <video 
          className={styles.heroVideo}
          autoPlay 
          muted 
          loop 
          poster="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
        >
          <source src="/videos/lookbook-hero.mp4" type="video/mp4" />
        </video>
        <div className="container">
          <motion.div 
            className={styles.heroContent}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className={styles.heroSubtitle}>THE ART OF FASHION</span>
            <h1 className={styles.heroTitle}>
              GashLuxe <span className={styles.textGradient}>Lookbook</span>
            </h1>
            <p className={styles.heroDescription}>
              Explore our seasonal stories, where fashion meets art. 
              Discover curated looks, campaign films, and styling inspiration.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Season Filter */}
      <section className={styles.seasonFilter}>
        <div className="container">
          <motion.div 
            className={styles.filterTabs}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {seasons.map(season => (
              <button
                key={season}
                className={`${styles.filterTab} ${activeSeason === season ? styles.active : ''}`}
                onClick={() => setActiveSeason(season)}
              >
                {season === 'all' ? 'All Stories' : season}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lookbook Stories Grid */}
      <section className={styles.storiesSection}>
        <div className="container">
          <motion.div 
            className={styles.storiesGrid}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {filteredStories.map(story => (
              <motion.div
                key={story.id}
                variants={fadeInUp}
                className={styles.storyCard}
                onClick={() => setActiveStory(story)}
              >
                <div className={styles.storyCover}>
                  <img src={story.coverImage} alt={story.title} />
                  <div className={styles.storyOverlay}>
                    <span className={styles.storySeason}>{story.season}</span>
                    <h3>{story.title}</h3>
                    <p>{story.subtitle}</p>
                    <div className={styles.storyColorPalette}>
                      {story.colorPalette.map((color, index) => (
                        <span 
                          key={index} 
                          className={styles.colorDot}
                          style={{ backgroundColor: color }}
                        ></span>
                      ))}
                    </div>
                    <button className={styles.exploreBtn}>
                      Explore Story <i className="bi-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Campaign Film Section */}
      <section className={styles.filmSection}>
        <div className="container">
          <motion.div 
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>
              <i className="bi bi-camera-reels"></i>
              Campaign Films
            </h2>
            <p>Experience the stories behind the collections</p>
          </motion.div>

          <motion.div 
            className={styles.filmGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {campaignVideos.map(video => (
              <motion.div
                key={video.id}
                variants={fadeInUp}
                className={styles.filmCard}
              >
                <div className={styles.filmThumbnail}>
                  <img src={video.thumbnail} alt={video.title} />
                  <button className={styles.playButton}>
                    <i className="bi bi-play-fill"></i>
                  </button>
                  <span className={styles.filmDuration}>{video.duration}</span>
                </div>
                <h3>{video.title}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Looks Carousel */}
      <section className={styles.featuredLooksSection}>
        <div className="container">
          <motion.div 
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>
              <i className="bi bi-star"></i>
              Featured Looks
            </h2>
            <p>Curated outfits from our latest collection</p>
          </motion.div>

          <motion.div 
            className={styles.looksCarousel}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {lookbookStories.flatMap(story => story.looks).slice(0, 5).map((look, index) => (
              <motion.div
                key={look.id}
                variants={fadeInUp}
                className={styles.lookCard}
                onClick={() => setSelectedLook(look)}
              >
                <img src={look.image} alt={`Look ${index + 1}`} />
                <div className={styles.lookOverlay}>
                  <span className={styles.lookCount}>{look.products.length} pieces</span>
                  <button className={styles.viewLookBtn}>
                    View Look <i className="bi-arrow-right"></i>
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Celebrity & Red Carpet */}
      <section className={styles.celebritySection}>
        <div className="container">
          <motion.div 
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>
              <i className="bi bi-award"></i>
              Red Carpet Moments
            </h2>
            <p>GashLuxe on the world's biggest stages</p>
          </motion.div>

          <motion.div 
            className={styles.celebrityGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {celebrityFeatures.map(celeb => (
              <motion.div
                key={celeb.id}
                variants={fadeInUp}
                className={styles.celebrityCard}
              >
                <img src={celeb.image} alt={celeb.name} />
                <div className={styles.celebrityInfo}>
                  <h3>{celeb.name}</h3>
                  <p className={styles.celebrityEvent}>{celeb.event}</p>
                  <p className={styles.celebrityLook}>Wearing: {celeb.look}</p>
                  <button className={styles.shopLookBtn}>
                    Shop This Look <i className="bi-arrow-right"></i>
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Behind the Scenes */}
      <section className={styles.behindScenesSection}>
        <div className="container">
          <motion.div 
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>
              <i className="bi bi-camera"></i>
              Behind the Scenes
            </h2>
            <p>Get an exclusive look at our creative process</p>
          </motion.div>

          <motion.div 
            className={styles.btsGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[1, 2, 3, 4].map(i => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className={styles.btsImage}
              >
                <img 
                  src={`https://images.unsplash.com/photo-${i === 1 ? '1509631179647-0177331693ae' : i === 2 ? '1539008835657-9e8e9680c956' : i === 3 ? '1572804013309-59a88b7e92f1' : '1583391733956-6c78276477e3'}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`} 
                  alt={`Behind the scenes ${i}`} 
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story Detail Modal */}
      <AnimatePresence>
        {activeStory && (
          <>
            <motion.div 
              className={styles.modalOverlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveStory(null)}
            />
            <motion.div 
              className={styles.storyModal}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              transition={{ type: 'spring', damping: 25 }}
            >
              <button 
                className={styles.modalClose}
                onClick={() => setActiveStory(null)}
              >
                <i className="bi bi-x-lg"></i>
              </button>

              <div className={styles.storyModalContent}>
                <div className={styles.storyModalHeader}>
                  <img src={activeStory.coverImage} alt={activeStory.title} />
                  <div className={styles.storyModalHeaderInfo}>
                    <span className={styles.storyModalSeason}>{activeStory.season}</span>
                    <h2>{activeStory.title}</h2>
                    <p className={styles.storyModalSubtitle}>{activeStory.subtitle}</p>
                    <p className={styles.storyModalDescription}>{activeStory.description}</p>
                    <div className={styles.storyModalPalette}>
                      {activeStory.colorPalette.map((color: string, index: number) => (
                        <div key={index} className={styles.paletteItem}>
                          <span className={styles.paletteDot} style={{ backgroundColor: color }}></span>
                          <span className={styles.paletteCode}>{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={styles.storyModalLooks}>
                  <h3>The Looks</h3>
                  <div className={styles.modalLooksGrid}>
                    {activeStory.looks.map((look: any, index: number) => (
                      <div key={index} className={styles.modalLookCard}>
                        <img src={look.image} alt={`Look ${index + 1}`} />
                        <div className={styles.modalLookProducts}>
                          <h4>Complete the Look</h4>
                          {look.products.map((product: any) => (
                            <div 
                              key={product.id} 
                              className={styles.modalLookProduct}
                              onClick={() => navigate(`/product/${product.id}`)}
                            >
                              <span className={styles.productName}>{product.name}</span>
                              <span className={styles.productDesigner}>by {product.designer}</span>
                              <span className={styles.productPrice}>{formatUGX(product.price)}</span>
                            </div>
                          ))}
                          <button className={styles.shopAllBtn}>
                            Shop All Items <i className="bi-arrow-right"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Look Detail Modal */}
      <AnimatePresence>
        {selectedLook && (
          <>
            <motion.div 
              className={styles.modalOverlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLook(null)}
            />
            <motion.div 
              className={styles.lookModal}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <button 
                className={styles.modalClose}
                onClick={() => setSelectedLook(null)}
              >
                <i className="bi bi-x-lg"></i>
              </button>

              <div className={styles.lookModalContent}>
                <div className={styles.lookModalImage}>
                  <img src={selectedLook.image} alt="Look" />
                </div>
                <div className={styles.lookModalProducts}>
                  <h3>Shop This Look</h3>
                  {selectedLook.products.map((product: any) => (
                    <div key={product.id} className={styles.lookModalProduct}>
                      <div className={styles.lookModalProductInfo}>
                        <h4>{product.name}</h4>
                        <p>by {product.designer}</p>
                        <span className={styles.lookModalPrice}>{formatUGX(product.price)}</span>
                      </div>
                      <button 
                        className={styles.addToCartBtn}
                        onClick={() => navigate(`/product/${product.id}`)}
                      >
                        <i className="bi bi-bag-plus"></i>
                      </button>
                    </div>
                  ))}
                  <button className={styles.checkoutAllBtn}>
                    Add All to Cart <i className="bi-arrow-right"></i>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Lookbook;