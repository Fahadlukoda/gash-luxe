// pages/Account.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import styles from './Account.module.css';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

// Helper function to get random image from array
const getRandomImage = (images: string[]) => {
  return images[Math.floor(Math.random() * images.length)];
};

// Image arrays (reusing from Collection)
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

// Sample order data
const orders = [
  {
    id: 'ORD-2024-001',
    date: '2024-03-15',
    status: 'Delivered',
    total: 3750000,
    items: [
      { name: 'Midnight Sapphire Gown', quantity: 1, price: 2850000 },
      { name: 'Crystal Heels', quantity: 1, price: 750000 },
      { name: 'Gold Necklace', quantity: 1, price: 150000 }
    ]
  },
  {
    id: 'ORD-2024-002',
    date: '2024-02-28',
    status: 'Processing',
    total: 1950000,
    items: [
      { name: 'Rose Gold Cocktail Dress', quantity: 1, price: 1950000 }
    ]
  },
  {
    id: 'ORD-2024-003',
    date: '2024-02-10',
    status: 'Delivered',
    total: 5200000,
    items: [
      { name: 'Modern Gomesi', quantity: 1, price: 2950000 },
      { name: 'Kente Blazer', quantity: 1, price: 2250000 }
    ]
  }
];

// Sample wishlist data with local images
const wishlist = [
  {
    id: 4,
    name: 'Emerald Velvet Blazer',
    designer: 'GashLuxe Couture',
    price: 1650000,
    image: getRandomImage(shortImages),
    inStock: true
  },
  {
    id: 6,
    name: 'Silk Peony Dress',
    designer: 'Sheilah Gashumba',
    price: 2100000,
    image: getRandomImage(tallImages),
    inStock: true
  },
  {
    id: 9,
    name: 'Gold Statement Necklace',
    designer: 'GashLuxe Jewelry',
    price: 450000,
    image: getRandomImage(shortImages),
    inStock: false
  }
];

// Sample saved addresses
const addresses = [
  {
    id: 1,
    type: 'Home',
    name: 'Sheilah Gashumba',
    address: '27 Clement Hill Road',
    area: 'Opposite Jikoni',
    city: 'Kampala',
    country: 'Uganda',
    phone: '+256 768 308 896',
    isDefault: true
  },
  {
    id: 2,
    type: 'Work',
    name: 'Sheilah Gashumba',
    address: 'Acacia Mall',
    area: 'Kisementi',
    city: 'Kampala',
    country: 'Uganda',
    phone: '+256 768 308 896',
    isDefault: false
  }
];

const Account: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [showAddAddress, setShowAddAddress] = useState(false);
  
  // Profile form state
  const [profile, setProfile] = useState({
    firstName: 'Sheilah',
    lastName: 'Gashumba',
    email: 'sheilah@gashluxe.com',
    phone: '+256 768 308 896',
    birthday: '1995-06-15',
    newsletter: true
  });

  // Format currency
  const formatUGX = (amount: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-UG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Get status badge class
  const getStatusClass = (status: string) => {
    switch(status.toLowerCase()) {
      case 'delivered': return styles.statusDelivered;
      case 'processing': return styles.statusProcessing;
      case 'shipped': return styles.statusShipped;
      case 'cancelled': return styles.statusCancelled;
      default: return '';
    }
  };

  return (
    <div className={styles.account}>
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
            <span className={styles.heroSubtitle}>WELCOME BACK</span>
            <h1 className={styles.heroTitle}>
              My <span className={styles.textGradient}>Account</span>
            </h1>
            <p className={styles.heroDescription}>
              Manage your profile, orders, and preferences
            </p>
          </motion.div>
        </div>
      </section>

      {/* Account Dashboard */}
      <section className={styles.dashboardSection}>
        <div className="container">
          <div className={styles.dashboardGrid}>
            {/* Sidebar */}
            <motion.div 
              className={styles.sidebar}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className={styles.userInfo}>
                <div className={styles.avatar}>
                  <img src="/images/mybossIG3.jpeg" alt="Profile" />
                </div>
                <h3>{profile.firstName} {profile.lastName}</h3>
                <p>{profile.email}</p>
              </div>

              <nav className={styles.sidebarNav}>
                <button 
                  className={`${styles.navItem} ${activeTab === 'profile' ? styles.active : ''}`}
                  onClick={() => setActiveTab('profile')}
                >
                  <i className="bi bi-person"></i>
                  <span>Profile</span>
                </button>
                <button 
                  className={`${styles.navItem} ${activeTab === 'orders' ? styles.active : ''}`}
                  onClick={() => setActiveTab('orders')}
                >
                  <i className="bi bi-box"></i>
                  <span>Orders</span>
                  <span className={styles.navBadge}>{orders.length}</span>
                </button>
                <button 
                  className={`${styles.navItem} ${activeTab === 'wishlist' ? styles.active : ''}`}
                  onClick={() => setActiveTab('wishlist')}
                >
                  <i className="bi bi-heart"></i>
                  <span>Wishlist</span>
                  <span className={styles.navBadge}>{wishlist.length}</span>
                </button>
                <button 
                  className={`${styles.navItem} ${activeTab === 'addresses' ? styles.active : ''}`}
                  onClick={() => setActiveTab('addresses')}
                >
                  <i className="bi bi-geo-alt"></i>
                  <span>Addresses</span>
                </button>
                <button 
                  className={`${styles.navItem} ${activeTab === 'settings' ? styles.active : ''}`}
                  onClick={() => setActiveTab('settings')}
                >
                  <i className="bi bi-gear"></i>
                  <span>Settings</span>
                </button>
              </nav>

              <button className={styles.logoutBtn}>
                <i className="bi bi-box-arrow-right"></i>
                <span>Logout</span>
              </button>
            </motion.div>

            {/* Main Content */}
            <motion.div 
              className={styles.mainContent}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <AnimatePresence mode="wait">
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={styles.tabContent}
                  >
                    <div className={styles.tabHeader}>
                      <h2>Profile Information</h2>
                      <button 
                        className={styles.editBtn}
                        onClick={() => setIsEditing(!isEditing)}
                      >
                        <i className={`bi ${isEditing ? 'bi-x' : 'bi-pencil'}`}></i>
                        {isEditing ? 'Cancel' : 'Edit Profile'}
                      </button>
                    </div>

                    <div className={styles.profileForm}>
                      <div className={styles.formGrid}>
                        <div className={styles.formGroup}>
                          <label>First Name</label>
                          <input
                            type="text"
                            value={profile.firstName}
                            onChange={(e) => setProfile({...profile, firstName: e.target.value})}
                            disabled={!isEditing}
                          />
                        </div>
                        <div className={styles.formGroup}>
                          <label>Last Name</label>
                          <input
                            type="text"
                            value={profile.lastName}
                            onChange={(e) => setProfile({...profile, lastName: e.target.value})}
                            disabled={!isEditing}
                          />
                        </div>
                        <div className={styles.formGroup}>
                          <label>Email</label>
                          <input
                            type="email"
                            value={profile.email}
                            onChange={(e) => setProfile({...profile, email: e.target.value})}
                            disabled={!isEditing}
                          />
                        </div>
                        <div className={styles.formGroup}>
                          <label>Phone</label>
                          <input
                            type="tel"
                            value={profile.phone}
                            onChange={(e) => setProfile({...profile, phone: e.target.value})}
                            disabled={!isEditing}
                          />
                        </div>
                        <div className={styles.formGroup}>
                          <label>Birthday</label>
                          <input
                            type="date"
                            value={profile.birthday}
                            onChange={(e) => setProfile({...profile, birthday: e.target.value})}
                            disabled={!isEditing}
                          />
                        </div>
                      </div>

                      <div className={styles.checkboxGroup}>
                        <label className={styles.checkbox}>
                          <input
                            type="checkbox"
                            checked={profile.newsletter}
                            onChange={(e) => setProfile({...profile, newsletter: e.target.checked})}
                            disabled={!isEditing}
                          />
                          <span>Receive newsletter and updates</span>
                        </label>
                      </div>

                      {isEditing && (
                        <motion.button 
                          className={styles.saveBtn}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          onClick={() => setIsEditing(false)}
                        >
                          Save Changes
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Orders Tab */}
                {activeTab === 'orders' && (
                  <motion.div
                    key="orders"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={styles.tabContent}
                  >
                    <div className={styles.tabHeader}>
                      <h2>Order History</h2>
                    </div>

                    <div className={styles.ordersList}>
                      {orders.map(order => (
                        <motion.div 
                          key={order.id}
                          className={styles.orderCard}
                          variants={fadeInUp}
                          initial="hidden"
                          animate="visible"
                          whileHover={{ y: -5 }}
                        >
                          <div className={styles.orderHeader}>
                            <div>
                              <span className={styles.orderId}>{order.id}</span>
                              <span className={styles.orderDate}>{formatDate(order.date)}</span>
                            </div>
                            <span className={`${styles.orderStatus} ${getStatusClass(order.status)}`}>
                              {order.status}
                            </span>
                          </div>

                          <div className={styles.orderItems}>
                            {order.items.map((item, index) => (
                              <div key={index} className={styles.orderItem}>
                                <span>{item.name} x{item.quantity}</span>
                                <span>{formatUGX(item.price)}</span>
                              </div>
                            ))}
                          </div>

                          <div className={styles.orderFooter}>
                            <span className={styles.orderTotal}>
                              Total: {formatUGX(order.total)}
                            </span>
                            <button className={styles.orderDetailsBtn}>
                              View Details <i className="bi-arrow-right"></i>
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Wishlist Tab */}
                {activeTab === 'wishlist' && (
                  <motion.div
                    key="wishlist"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={styles.tabContent}
                  >
                    <div className={styles.tabHeader}>
                      <h2>My Wishlist</h2>
                      <span className={styles.wishlistCount}>{wishlist.length} items</span>
                    </div>

                    <div className={styles.wishlistGrid}>
                      {wishlist.map(item => (
                        <motion.div
                          key={item.id}
                          className={styles.wishlistCard}
                          variants={fadeInUp}
                          initial="hidden"
                          animate="visible"
                          whileHover={{ y: -10 }}
                        >
                          <div className={styles.wishlistImage}>
                            <img src={item.image} alt={item.name} />
                            {!item.inStock && (
                              <span className={styles.outOfStock}>Out of Stock</span>
                            )}
                            <button className={styles.removeWishlist}>
                              <i className="bi bi-x"></i>
                            </button>
                          </div>
                          <div className={styles.wishlistInfo}>
                            <h3>{item.name}</h3>
                            <p>by {item.designer}</p>
                            <div className={styles.wishlistFooter}>
                              <span className={styles.wishlistPrice}>{formatUGX(item.price)}</span>
                              <button 
                                className={styles.moveToCartBtn}
                                disabled={!item.inStock}
                                onClick={() => navigate(`/product/${item.id}`)}
                              >
                                <i className="bi bi-bag-plus"></i>
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {wishlist.length === 0 && (
                      <div className={styles.emptyWishlist}>
                        <i className="bi bi-heart"></i>
                        <h3>Your wishlist is empty</h3>
                        <p>Save items you love to your wishlist</p>
                        <button 
                          className={styles.shopNowBtn}
                          onClick={() => navigate('/collections')}
                        >
                          Shop Now
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Addresses Tab */}
                {activeTab === 'addresses' && (
                  <motion.div
                    key="addresses"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={styles.tabContent}
                  >
                    <div className={styles.tabHeader}>
                      <h2>Saved Addresses</h2>
                      <button 
                        className={styles.addAddressBtn}
                        onClick={() => setShowAddAddress(true)}
                      >
                        <i className="bi bi-plus"></i>
                        Add New Address
                      </button>
                    </div>

                    <div className={styles.addressesGrid}>
                      {addresses.map(address => (
                        <motion.div
                          key={address.id}
                          className={styles.addressCard}
                          variants={fadeInUp}
                          initial="hidden"
                          animate="visible"
                          whileHover={{ y: -5 }}
                        >
                          {address.isDefault && (
                            <span className={styles.defaultBadge}>Default</span>
                          )}
                          <span className={styles.addressType}>{address.type}</span>
                          <h3>{address.name}</h3>
                          <p>{address.address}</p>
                          <p>{address.area}</p>
                          <p>{address.city}, {address.country}</p>
                          <p className={styles.addressPhone}>{address.phone}</p>
                          <div className={styles.addressActions}>
                            <button className={styles.editAddress}>
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button className={styles.deleteAddress}>
                              <i className="bi bi-trash"></i>
                            </button>
                            {!address.isDefault && (
                              <button className={styles.setDefaultBtn}>
                                Set as Default
                              </button>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Add Address Modal */}
                    <AnimatePresence>
                      {showAddAddress && (
                        <>
                          <motion.div 
                            className={styles.modalOverlay}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowAddAddress(false)}
                          />
                          <motion.div 
                            className={styles.addressModal}
                            initial={{ opacity: 0, y: 50, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 50, scale: 0.9 }}
                          >
                            <div className={styles.modalHeader}>
                              <h3>Add New Address</h3>
                              <button onClick={() => setShowAddAddress(false)}>
                                <i className="bi bi-x-lg"></i>
                              </button>
                            </div>
                            <div className={styles.modalBody}>
                              <form>
                                <div className={styles.formGroup}>
                                  <label>Address Type</label>
                                  <select>
                                    <option>Home</option>
                                    <option>Work</option>
                                    <option>Other</option>
                                  </select>
                                </div>
                                <div className={styles.formGroup}>
                                  <label>Full Name</label>
                                  <input type="text" placeholder="Full name" />
                                </div>
                                <div className={styles.formGroup}>
                                  <label>Address Line 1</label>
                                  <input type="text" placeholder="Street address" />
                                </div>
                                <div className={styles.formGroup}>
                                  <label>Address Line 2 (Optional)</label>
                                  <input type="text" placeholder="Apartment, suite, etc." />
                                </div>
                                <div className={styles.formRow}>
                                  <div className={styles.formGroup}>
                                    <label>City</label>
                                    <input type="text" placeholder="City" />
                                  </div>
                                  <div className={styles.formGroup}>
                                    <label>Country</label>
                                    <input type="text" value="Uganda" disabled />
                                  </div>
                                </div>
                                <div className={styles.formGroup}>
                                  <label>Phone Number</label>
                                  <input type="tel" placeholder="+256 XXX XXX XXX" />
                                </div>
                                <div className={styles.checkboxGroup}>
                                  <label className={styles.checkbox}>
                                    <input type="checkbox" />
                                    <span>Set as default address</span>
                                  </label>
                                </div>
                                <div className={styles.modalActions}>
                                  <button 
                                    type="button"
                                    className={styles.cancelBtn}
                                    onClick={() => setShowAddAddress(false)}
                                  >
                                    Cancel
                                  </button>
                                  <button type="submit" className={styles.saveAddressBtn}>
                                    Save Address
                                  </button>
                                </div>
                              </form>
                            </div>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}

                {/* Settings Tab */}
                {activeTab === 'settings' && (
                  <motion.div
                    key="settings"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={styles.tabContent}
                  >
                    <div className={styles.tabHeader}>
                      <h2>Account Settings</h2>
                    </div>

                    <div className={styles.settingsSection}>
                      <h3>Preferences</h3>
                      <div className={styles.settingsList}>
                        <label className={styles.settingItem}>
                          <div>
                            <strong>Email Notifications</strong>
                            <p>Receive order updates and promotions</p>
                          </div>
                          <input type="checkbox" defaultChecked />
                        </label>
                        <label className={styles.settingItem}>
                          <div>
                            <strong>SMS Notifications</strong>
                            <p>Get text alerts for order status</p>
                          </div>
                          <input type="checkbox" defaultChecked />
                        </label>
                        <label className={styles.settingItem}>
                          <div>
                            <strong>Newsletter</strong>
                            <p>Weekly updates on new arrivals</p>
                          </div>
                          <input type="checkbox" defaultChecked />
                        </label>
                      </div>
                    </div>

                    <div className={styles.settingsSection}>
                      <h3>Privacy</h3>
                      <div className={styles.settingsList}>
                        <label className={styles.settingItem}>
                          <div>
                            <strong>Profile Visibility</strong>
                            <p>Make my profile public</p>
                          </div>
                          <input type="checkbox" />
                        </label>
                        <label className={styles.settingItem}>
                          <div>
                            <strong>Order History</strong>
                            <p>Keep my order history private</p>
                          </div>
                          <input type="checkbox" defaultChecked />
                        </label>
                      </div>
                    </div>

                    <div className={styles.settingsSection}>
                      <h3>Security</h3>
                      <button className={styles.changePasswordBtn}>
                        <i className="bi bi-lock"></i>
                        Change Password
                      </button>
                      <button className={styles.twoFactorBtn}>
                        <i className="bi bi-shield"></i>
                        Enable Two-Factor Authentication
                      </button>
                    </div>

                    <div className={styles.dangerZone}>
                      <h3>Danger Zone</h3>
                      <button className={styles.deleteAccountBtn}>
                        <i className="bi bi-exclamation-triangle"></i>
                        Delete Account
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Account;