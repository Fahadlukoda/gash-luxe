// Home.tsx - Transformed with premium pink, peach, and gold theme
import Hero from '../components/Hero/Hero';
import ProductShowcase from '../components/ProductShowcase/ProductShowcase';
import styles from './Home.module.css';

// Helper function to get random image from array
const getRandomImage = (images: string[]) => {
  return images[Math.floor(Math.random() * images.length)];
};

// Image arrays (reusing from other pages)
const tallImages = [
  '/images/myboss19.jpeg',
  '/images/myboss18.jpeg',
  '/images/myboss16.jpeg',
  '/images/myboss15.jpeg',
  '/images/myboss17.jpeg',
  '/images/myboss23.jpeg',
  '/images/story2.jpeg'
];

const shortImages = [
  '/images/myboss11.jpeg',
  '/images/myboss12.jpeg',
  '/images/myboss13.jpeg',
  '/images/myboss4.jpeg',
  '/images/myboss14.jpeg',
  '/images/myboss22.jpeg',
  '/images/model1.png'
];

// Category images with random distribution
const categoryImages = {
  evening: getRandomImage(tallImages), // Tall images for evening wear
  cocktail: getRandomImage(shortImages), // Short images for cocktail
  daywear: getRandomImage(shortImages), // Short images for daywear
  accessories: getRandomImage(shortImages), // Short images for accessories
};

const featuredProducts = [
  {
    id: 1,
    name: 'Midnight Sapphire Gown',
    designer: 'Eleanor Vane',
    price: "530,000",
    originalPrice: "600,000",
    image: getRandomImage(tallImages), // Tall image for gown
    badge: 'Limited Edition',
    category: 'evening'
  },
  {
    id: 2,
    name: 'Rose Gold Cocktail Dress',
    designer: 'Isabella Rossi',
    price: "450,000",
    originalPrice: "550,000",
    image: getRandomImage(shortImages), // Short image for cocktail dress
    badge: 'New Arrival',
    category: 'cocktail'
  },
  {
    id: 3,
    name: 'Champagne Sequin Jumpsuit',
    designer: 'Celine Dubois',
    price: "225,000",
    originalPrice: "280,000",
    image: getRandomImage(tallImages), // Tall image for jumpsuit
    badge: '-20%',
    category: 'evening'
  },
  {
    id: 4,
    name: 'Emerald Velvet Blazer',
    designer: 'Victoria Hayes',
    price: "165,000",
    originalPrice: "195,000",
    image: getRandomImage(shortImages), // Short image for blazer
    badge: 'Best Seller',
    category: 'daywear'
  },
  {
    id: 5,
    name: 'Diamond Mesh Bag',
    designer: 'Aurora James',
    price: "89,000",
    originalPrice: "120,000",
    image: getRandomImage(shortImages), // Short image for accessory
    badge: 'Sale',
    category: 'accessories'
  },
  {
    id: 6,
    name: 'Silk Peony Dress',
    designer: 'Flora Beaumont',
    price: "210,000",
    originalPrice: "260,000",
    image: getRandomImage(tallImages), // Tall image for dress
    badge: 'Exclusive',
    category: 'cocktail'
  },
  {
    id: 7,
    name: 'Crystal Embellished Heels',
    designer: 'Luna Pierce',
    price: "75,000",
    originalPrice: "95,000",
    image: getRandomImage(shortImages), // Short image for shoes
    badge: 'New',
    category: 'accessories'
  },
  {
    id: 8,
    name: 'Ivory Lace Maxi Dress',
    designer: 'Seraphina Chen',
    price: "325,000",
    originalPrice: "380,000",
    image: getRandomImage(tallImages), // Tall image for maxi dress
    badge: 'Limited',
    category: 'evening'
  },
  {
    id: 9,
    name: 'Gold Statement Necklace',
    designer: 'Ophelia Grace',
    price: "45,000",
    originalPrice: "65,000",
    image: getRandomImage(shortImages), // Short image for jewelry
    badge: 'Sale',
    category: 'accessories'
  }
];

// Instagram posts with specific IG images
const instagramPosts = [
  '/images/mybossIG.jpeg',
  '/images/mybossIG2.jpeg',
  '/images/mybossIG3.jpeg',
  '/images/mybossIG4.jpeg',
  '/images/mybossIG5.jpeg',
  '/images/mybossIG6.jpeg', 
];

const Home: React.FC = () => {
  return (
    <div className={styles.home}>
      
      {/* Hero Section - Pink & Gold Theme */}
      <Hero />

      {/* Intro Section with 5D Icons - Pink & Gold Theme */}
      <section className={styles.introSection}>
        <div className="container">
          <div className={styles.introGrid}>
            <div className={styles.introText}>
              <span className={`${styles.sectionSubtitle} font-serif`}>HERITAGE OF ELEGANCE</span>
              <h2 className={`${styles.sectionTitle} font-display`}>Where Craftsmanship<br />Meets Couture</h2>
              <div className={styles.introDivider}></div>
              <p className={styles.introParagraph}>
                For over two decades, we've curated exceptional pieces that 
                combine artistic vision with uncompromising quality. Each 
                garment in our collection is carefully selected to offer you not 
                just fashion, but a statement of individuality.
              </p>
              <p className={styles.introParagraph}>
                From red carpet gowns to everyday elegance, discover creations 
                that resonate with your unique style and aspirations.
              </p>
            </div>
            <div className={styles.introFeatures}>
              <div className={`${styles.featureCard} card-5d`}>
                <div className={`${styles.featureIcon} icon-5d`}>
                  <i className="bi bi-gem"></i>
                </div>
                <h3>Premium Materials</h3>
                <p>Finest silks, laces, and hand-selected fabrics</p>
                <div className="card-glow"></div>
              </div>
              <div className={`${styles.featureCard} card-5d`}>
                <div className={`${styles.featureIcon} icon-5d`}>
                  <i className="bi bi-scissors"></i>
                </div>
                <h3>Artisanal Craft</h3>
                <p>Hand-finished details by master couturiers</p>
                <div className="card-glow"></div>
              </div>
              <div className={`${styles.featureCard} card-5d`}>
                <div className={`${styles.featureIcon} icon-5d`}>
                  <i className="bi bi-person-badge"></i>
                </div>
                <h3>Personal Styling</h3>
                <p>Dedicated stylists for your perfect look</p>
                <div className="card-glow"></div>
              </div>
              <div className={`${styles.featureCard} card-5d`}>
                <div className={`${styles.featureIcon} icon-5d`}>
                  <i className="bi bi-tree"></i>
                </div>
                <h3>Sustainable Luxury</h3>
                <p>Ethically sourced and eco-conscious practices</p>
                <div className="card-glow"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section with 5D Effects */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={`${styles.sectionSubtitle} font-serif`}>CURATED COLLECTIONS</span>
            <h2 className={`${styles.sectionHeading} font-display`}>
              Shop by <span className={styles.textGradient}>Category</span>
            </h2>
            <p className={styles.sectionDescription}>Discover our curated collections for every occasion</p>
          </div>

          <div className={styles.categoryGrid}>
            {Object.entries(categoryImages).map(([key, src]) => (
              <div key={key} className={`${styles.categoryCard} card-5d`}>
                <img src={src} alt={key} className={styles.categoryImage} />
                <div className={styles.categoryOverlay}>
                  <h3 className="font-serif">{key.charAt(0).toUpperCase() + key.slice(1)}</h3>
                  <p>Explore Collection <i className="bi-arrow-right"></i></p>
                </div>
                <div className="card-glow"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products with 5D Stats Bar */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={`${styles.sectionSubtitle} font-serif`}>THE LATEST</span>
            <h2 className={`${styles.sectionHeading} font-display`}>
              Featured <span className={styles.textGradient}>Arrivals</span>
            </h2>
            <p className={styles.sectionDescription}>The most anticipated pieces of the season</p>
          </div>

          {/* Stats Bar - Pink & Gold Theme */}
          <div className={styles.statsBar}>
            <div className={styles.statItem}>
              <span className={`${styles.statNumber} font-serif`}>500+</span>
              <span className={styles.statLabel}>Designer Pieces</span>
            </div>
            <div className={styles.statItem}>
              <span className={`${styles.statNumber} font-serif`}>50</span>
              <span className={styles.statLabel}>Luxury Brands</span>
            </div>
            <div className={styles.statItem}>
              <span className={`${styles.statNumber} font-serif`}>15K</span>
              <span className={styles.statLabel}>Happy Clients</span>
            </div>
            <div className={styles.statItem}>
              <span className={`${styles.statNumber} font-serif`}>4.9</span>
              <span className={styles.statLabel}>Client Rating</span>
            </div>
          </div>

          <div className={styles.featuredGrid}>
            {featuredProducts.map((product) => (
              <div key={product.id} className={`${styles.featuredCard} card-5d`}>
                <div className={styles.featuredImageWrapper}>
                  <img src={product.image} alt={product.name} className={styles.featuredImage} />
                  <span className={styles.featuredBadge}>{product.badge}</span>
                </div>
                <div className={styles.featuredContent}>
                  <h3 className="font-serif">{product.name}</h3>
                  <p className={styles.designer}>by {product.designer}</p>
                  <div className={styles.featuredFooter}>
                    <div>
                      <span className={styles.featuredPrice}>
                        Ugx {product.price}
                        <small>Ugx {product.originalPrice}</small>
                      </span>
                    </div>
                    <button className={`${styles.featuredButton} icon-5d`}>
                      <i className="bi-plus-lg"></i>
                    </button>
                  </div>
                </div>
                <div className="card-glow"></div>
              </div>
            ))}
          </div>
          
          <div className={styles.viewAllContainer}>
            <button className={styles.viewAllButton}>
              View Full Collection <i className="bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </section>

      {/* ProductShowcase Component */}
      <ProductShowcase />

      {/* Instagram Feed with 5D Effects */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={`${styles.sectionSubtitle} font-serif`}>FOLLOW US</span>
            <h2 className={`${styles.sectionHeading} font-display`}>
              <i className="bi-instagram me-2"></i>
              #Gash<span className={styles.textGradient}>Luxe</span>
            </h2>
            <p className={styles.sectionDescription}>Follow us for daily inspiration and style tips</p>
          </div>

          <div className={styles.instagramGrid}>
            {instagramPosts.map((post, index) => (
              <div key={index} className={`${styles.instagramCard} card-5d`}>
                <img src={post} alt={`Instagram post ${index + 1}`} className={styles.instagramImage} />
                <div className={styles.instagramOverlay}>
                  <i className="bi-instagram icon-5d"></i>
                </div>
                <div className="card-glow"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section with 5D Contact Form Style */}
      <section className={styles.newsletterSection}>
        <div className="container">
          <div className={`${styles.newsletterContent} card-5d`}>
            <span className={`${styles.sectionSubtitle} font-serif`}>EXCLUSIVE ACCESS</span>
            <h2 className="font-display">Join the Gash Luxe Circle</h2>
            <p className={styles.newsletterDescription}>
              Subscribe for exclusive access to new arrivals, private sales, and style inspiration
            </p>
            <div className={styles.newsletterForm}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                aria-label="Email for newsletter"
                className={styles.newsletterInput}
              />
              <button className={styles.newsletterButton}>
                Subscribe
                <i className="bi-arrow-right"></i>
              </button>
            </div>
            <div className="card-glow"></div>
          </div>
        </div>
      </section>

      {/* Contact Section - Pink & Gold Theme */}
      <section id="contact" className={styles.contactSection}>
        <div className="container">
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <span className={`${styles.sectionSubtitle} font-serif`}>GET IN TOUCH</span>
              <h2 className={`${styles.sectionTitle} font-display`}>Experience<br />Luxury Firsthand</h2>
              <p className={styles.contactDescription}>
                Visit our flagship boutique for personalized styling and exclusive previews.
              </p>
              <div className={styles.contactDetails}>
                <div className={styles.contactItem}>
                  <div className={`${styles.contactIcon} icon-5d`}>
                    <i className="bi bi-geo-alt"></i>
                  </div>
                  <div>
                    <h4 className="font-serif">Visit Our Boutique</h4>
                    <p>27 Clement Hill Rd<br />Opposite Jikoni</p>
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <div className={`${styles.contactIcon} icon-5d`}>
                    <i className="bi bi-telephone"></i>
                  </div>
                  <div>
                    <h4 className="font-serif">Personal Stylist</h4>
                    <p>(+256) 768-308-896</p>
                    <p>Mon-Sat, 10am - 7pm</p>
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <div className={`${styles.contactIcon} icon-5d`}>
                    <i className="bi bi-envelope"></i>
                  </div>
                  <div>
                    <h4 className="font-serif">Email</h4>
                    <p>info@gashluxe.com</p>
                    <p>style@luxestyle.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className={`${styles.contactFormWrapper} card-5d`}>
              <div className={styles.contactForm}>
                <h3 className="font-serif">Book a Styling Session</h3>
                <form>
                  <div className={styles.formGroup}>
                    <input type="text" placeholder="Your Name" className={styles.formInput} />
                  </div>
                  <div className={styles.formGroup}>
                    <input type="email" placeholder="Email Address" className={styles.formInput} />
                  </div>
                  <div className={styles.formGroup}>
                    <input type="tel" placeholder="Phone Number" className={styles.formInput} />
                  </div>
                  <div className={styles.formGroup}>
                    <select className={styles.formSelect}>
                      <option>Preferred Appointment Time</option>
                      <option>Morning (10am - 12pm)</option>
                      <option>Afternoon (12pm - 4pm)</option>
                      <option>Evening (4pm - 7pm)</option>
                    </select>
                  </div>
                  <button type="submit" className={styles.submitButton}>
                    Request Appointment
                    <i className="bi-arrow-right"></i>
                  </button>
                </form>
              </div>
              <div className="card-glow"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;