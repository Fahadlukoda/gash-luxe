// Hero.tsx - Transformed with premium pink, peach, and gold theme
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
  return (
    <section className={`position-relative ${styles.hero}`}>
      {/* Hero Image with Overlay - Pink & Gold Theme */}
      <div className={styles.heroImageWrapper}>
        <img 
          src="/images/MybossHero2.png" 
          alt="GASH LUXE - Premium Fashion" 
          className={styles.heroImage}
        />
        {/* Gradient overlay with pink and gold */}
        <div className={styles.heroOverlay}></div>
        
        {/* Content centered on hero image */}
        <div className={styles.heroContent}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8 text-center">
                {/* Premium Subtitle - Pink & Gold Theme */}
                <span className={`${styles.heroSubtitle} font-serif`}>
                
                </span>

                {/* Premium Title with Animation */}
                <h1 className={`${styles.heroTitle} font-display`}>
      
                </h1>
                
                <p className={`${styles.heroDescription} font-light`}>
                  
                </p>

                {/* Hero Stats - Pink & Gold Theme */}
                <div className={styles.heroStats}>
                  <div className={styles.statItem}>
                    <span className={`${styles.statNumber} font-serif`}>150+</span>
                    <span className={styles.statLabel}>Exclusive Pieces</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={`${styles.statNumber} font-serif`}>25+</span>
                    <span className={styles.statLabel}>Master Designers</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={`${styles.statNumber} font-serif`}>50k+</span>
                    <span className={styles.statLabel}>Happy Clients</span>
                  </div>
                </div>

                {/* Premium Buttons - Pink & Gold Theme */}
                <div className={styles.heroCta}>
                  <button 
                    className={`btn ${styles.btnPrimary} gradient-btn`}
                    onClick={() => console.log('Shop Now')}
                  >
                    SHOP NOW
                    <i className="bi-arrow-right ms-2"></i>
                  </button>
                  
                  <button 
                    className={`btn ${styles.btnOutline}`}
                    onClick={() => console.log('View Collection')}
                  >
                    VIEW COLLECTION
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Scroll Indicator - Pink & Gold Theme */}
      <div className={styles.heroScrollIndicator}>
        <span>Scroll to explore</span>
        <div className={`${styles.scrollLine} gradient-bg`}></div>
      </div>

      {/* Diagonal Images Section - Now with Pink & Gold Theme */}
      <div className={styles.diagonalSection}>
        <div className="container">
          <div className="row">
            {/* First Diagonal Image - Myboss3.png */}
            <div className="col-md-6">
              <div className={`${styles.diagonalCard} card-5d`}>
                <div className={styles.diagonalImageWrapper}>
                  <img 
                    src="/images/Myboss3.jpeg" 
                    alt="Evening Collection"
                    className={styles.diagonalImage}
                  />
                  <div className={styles.diagonalOverlay}></div>
                  <div className={styles.diagonalContent}>
                    <span className={`${styles.diagonalSubtitle} font-serif`}>EVENING</span>
                    <h3 className="font-display">Elegance</h3>
                    <p className="font-light">Discover our exclusive evening gown collection</p>
                    <a href="/collections/evening" className={styles.diagonalLink}>
                      Explore Collection <i className="bi-arrow-right"></i>
                    </a>
                  </div>
                  <div className="card-glow"></div>
                </div>
              </div>
            </div>

            {/* Second Diagonal Image - Shanitah9.png */}
            <div className="col-md-6">
              <div className={`${styles.diagonalCard} ${styles.diagonalReverse} card-5d`}>
                <div className={styles.diagonalImageWrapper}>
                  <img 
                    src="/images/shanitah9.jpeg" 
                    alt="Cocktail Collection"
                    className={styles.diagonalImage}
                  />
                  <div className={styles.diagonalOverlay}></div>
                  <div className={styles.diagonalContent}>
                    <span className={`${styles.diagonalSubtitle} font-serif`}>COCKTAIL</span>
                    <h3 className="font-display">Chic</h3>
                    <p className="font-light">Perfect pieces for your special occasions</p>
                    <a href="/collections/cocktail" className={styles.diagonalLink}>
                      Explore Collection <i className="bi-arrow-right"></i>
                    </a>
                  </div>
                  <div className="card-glow"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;