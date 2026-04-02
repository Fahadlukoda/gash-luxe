// src/types/index.ts

// ==================== PRODUCT TYPES ====================

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  designer: string;
  description?: string;
  image: string;
  hoverImage?: string;
  category: 'evening' | 'cocktail' | 'daywear' | 'accessories' | 'new' | 'sale' | 'cultural' | string;
  subCategory?: string;
  colors: string[];
  sizes: string[];
  badge?: 'Hot' | 'New' | 'Sale' | 'Limited' | 'Exclusive' | 'Best Seller' | '-30%' | '-20%' | string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isSale?: boolean;
  isLimited?: boolean;
  isExclusive?: boolean;
  releaseDate?: string;
  tags?: string[];
  inStock: boolean;
  stockCount?: number;
  sku?: string;
}

export interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
  isWishlisted?: boolean;
  onToggleWishlist?: (id: number) => void;
  onQuickView?: (product: Product) => void;
  onAddToCart?: (product: Product, size: string, color: string) => void;
  index?: number;
}

export interface ProductGridProps {
  products?: Product[];
  category?: string;
  viewMode?: 'grid' | 'list';
  sortBy?: 'featured' | 'newest' | 'price-low' | 'price-high' | 'popular';
  onLoadMore?: () => void;
  hasMore?: boolean;
  isLoading?: boolean;
}

export interface ProductShowcaseProps {
  title?: string;
  subtitle?: string;
  showFilters?: boolean;
  showSort?: boolean;
  productsPerPage?: number;
}

// ==================== NAVIGATION TYPES ====================

export interface NavItem {
  id: string;
  name: string;
  path: string;
  href?: string;
  icon?: string;
  badge?: string;
  dropdown?: {
    name: string;
    path: string;
    href?: string;
    icon?: string;
  }[];
}

export interface NavbarProps {
  transparent?: boolean;
  darkMode?: boolean;
  showTopBar?: boolean;
  onSearch?: (query: string) => void;
  onCartClick?: () => void;
  onWishlistClick?: () => void;
  onAccountClick?: () => void;
}

export interface TopBarProps {
  showShipping?: boolean;
  showConcierge?: boolean;
  showWishlist?: boolean;
}

// ==================== ANIMATION TYPES ====================

export type Direction = 'left' | 'right' | 'up' | 'down' | 'none';

// Fixed: Replaced 'any' with proper types
export interface AnimationVariants {
  initial: Record<string, number | string | boolean>;
  animate: Record<string, number | string | boolean>;
  exit?: Record<string, number | string | boolean>;
  transition?: Record<string, number | string>;
}

export interface ScrollAnimationProps {
  threshold?: number;
  once?: boolean;
  delay?: number;
  duration?: number;
  direction?: Direction;
  distance?: number;
}

export interface ParallaxProps {
  speed?: number;
  direction?: Direction;
}

export interface RevealTextProps {
  text: string;
  delay?: number;
  duration?: number;
  staggerChildren?: number;
  threshold?: number;
  once?: boolean;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
}

export interface MagneticProps {
  strength?: number;
  className?: string;
  children: React.ReactNode;
}

// ==================== HERO TYPES ====================

export interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  badge?: string;
  features?: {
    icon: string;
    text: string;
  }[];
  stats?: {
    value: string;
    label: string;
  }[];
  primaryButtonText?: string;
  secondaryButtonText?: string;
  onPrimaryButtonClick?: () => void;
  onSecondaryButtonClick?: () => void;
  showScrollIndicator?: boolean;
}

export interface Hero3DProps {
  modelPath?: string;
  backgroundColor?: string;
  ambientLightIntensity?: number;
  pointLightIntensity?: number;
  spotlightIntensity?: number;
  enableOrbit?: boolean;
  autoRotate?: boolean;
  rotationSpeed?: number;
}

// ==================== 3D TYPES ====================

export interface FloatingModelProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  color?: string;
  opacity?: number;
  wireframe?: boolean;
  animate?: boolean;
  animationSpeed?: number;
}

export interface Scene3DProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  controls?: boolean;
  shadows?: boolean;
  backgroundColor?: string;
}

// ==================== UI TYPES ====================

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold' | 'pink';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: string;
  iconPosition?: 'left' | 'right';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export interface BadgeProps {
  text: string;
  variant?: 'pink' | 'gold' | 'sale' | 'new' | 'limited' | 'exclusive';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'glass' | 'luxury';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

// ==================== CART TYPES ====================

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

// ==================== WISHLIST TYPES ====================

export interface WishlistContextType {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (id: number) => void;
  isInWishlist: (id: number) => boolean;
  clearWishlist: () => void;
}

// ==================== FILTER TYPES ====================

export interface FilterOptions {
  categories: string[];
  priceRange: [number, number];
  colors: string[];
  sizes: string[];
  designers: string[];
  availability: 'all' | 'inStock' | 'outOfStock';
}

export interface FilterProps {
  options: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  onSortChange: (sort: string) => void;
  availableFilters?: Partial<FilterOptions>;
}

// ==================== USER TYPES ====================

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  wishlist?: number[];
  orders?: Order[];
  addresses?: Address[];
  preferences?: UserPreferences;
}

export interface Address {
  id: string;
  type: 'shipping' | 'billing';
  firstName: string;
  lastName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface UserPreferences {
  newsletter: boolean;
  smsUpdates: boolean;
  emailUpdates: boolean;
  preferredCategories?: string[];
}

// ==================== ORDER TYPES ====================

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

// ==================== REVIEW TYPES ====================

export interface Review {
  id: number;
  productId: number;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
  verified: boolean;
  createdAt: string;
  helpful: number;
}

// ==================== API TYPES ====================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

// ==================== CONTEXT TYPES ====================

export interface ThemeContextType {
  theme: 'light' | 'dark' | 'luxury';
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark' | 'luxury') => void;
}

export interface UIContextType {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (isOpen: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (isOpen: boolean) => void;
  activeModal: string | null;
  setActiveModal: (modal: string | null) => void;
  showToast: (message: string, type: 'success' | 'error' | 'info' | 'warning') => void;
}

// ==================== FORM TYPES ====================

export interface NewsletterFormData {
  email: string;
  name?: string;
  preferences?: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  orderNumber?: string;
}

export interface CheckoutFormData {
  email: string;
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: string;
  cardDetails?: {
    number: string;
    expiry: string;
    cvv: string;
    name: string;
  };
  notes?: string;
  subscribeToNewsletter?: boolean;
}

// ==================== STYLE TYPES ====================

export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    [key: string]: string;
  };
  fonts: {
    heading: string;
    body: string;
    accent: string;
  };
  breakpoints: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  spacing: Record<string, string>;
  shadows: Record<string, string>;
  borderRadius: Record<string, string>;
}

// ==================== UTILITY TYPES ====================

// Fixed: Changed from {} to object or more specific types
export type WithChildren<T = object> = T & { children: React.ReactNode };

export type WithClassName<T = object> = T & { className?: string };

export type WithTestId<T = object> = T & { testId?: string };

export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// ==================== EVENT TYPES ====================

export interface DragEvent {
  itemId: number;
  fromIndex: number;
  toIndex: number;
}

// Fixed: Replaced 'any' with 'unknown' for better type safety
export interface FilterChangeEvent {
  type: string;
  value: unknown;
}

// ==================== SEARCH TYPES ====================

export interface SearchResult {
  products: Product[];
  categories: string[];
  designers: string[];
  totalResults: number;
  query: string;
}

export interface SearchProps {
  onSearch: (query: string) => void;
  onResultClick: (result: SearchResult) => void;
  recentSearches?: string[];
  popularSearches?: string[];
}