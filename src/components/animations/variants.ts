// src/components/animations/variants.ts
import type { Variants } from 'framer-motion';

// Custom easing curve for luxury feel - use string instead of array for TypeScript compatibility
const luxuryEasing = [0.43, 0.13, 0.23, 0.96] as const;

// Helper to create transition objects
const createTransition = (duration: number, delay: number = 0) => ({
  duration,
  delay,
  ease: luxuryEasing,
});

// Page Transition
export const pageTransition: Variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: createTransition(0.8),
  },
  exit: {
    opacity: 0,
    transition: createTransition(0.5),
  },
};

// Stagger Container for children animations
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

// Fade In Up animation
export const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: createTransition(0.6),
  },
};

// Fade In animation
export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: createTransition(0.8),
  },
};

// Scale In animation
export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: createTransition(0.6),
  },
};

// Slide In Left
export const slideInLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -100,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: createTransition(0.6),
  },
};

// Slide In Right
export const slideInRight: Variants = {
  hidden: {
    opacity: 0,
    x: 100,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: createTransition(0.6),
  },
};

// Text Reveal animation - use a simpler approach to avoid complex typing
export const textReveal = {
  hidden: {
    opacity: 0,
    y: 100,
  },
  show: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: custom * 0.2,
      ease: luxuryEasing,
    },
  }),
} as Variants;

// Word Reveal animation
export const wordReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: createTransition(0.5),
  },
};

// Letter animation for cool text effects
export const letterAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
    rotate: 10,
  },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: createTransition(0.4),
  },
};

// 3D Flip animation
export const flipIn: Variants = {
  hidden: {
    opacity: 0,
    rotateY: 90,
  },
  show: {
    opacity: 1,
    rotateY: 0,
    transition: createTransition(0.8),
  },
};

// Rotate In animation
export const rotateIn: Variants = {
  hidden: {
    opacity: 0,
    rotate: -10,
    scale: 0.9,
  },
  show: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: createTransition(0.6),
  },
};

// Blur In animation
export const blurIn: Variants = {
  hidden: {
    opacity: 0,
    filter: 'blur(10px)',
  },
  show: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: createTransition(0.8),
  },
};

// Container variants for grid layouts
export const gridContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// Modal animations
export const modalVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    y: 50,
  },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: createTransition(0.5),
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    y: 50,
    transition: createTransition(0.3),
  },
};

// Backdrop animations
export const backdropVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: createTransition(0.3),
  },
  exit: {
    opacity: 0,
    transition: createTransition(0.3),
  },
};

// Drawer/Slide panel animations
export const drawerVariants: Variants = {
  hidden: {
    x: '100%',
  },
  show: {
    x: 0,
    transition: {
      type: 'spring',
      damping: 25,
      stiffness: 200,
    },
  },
  exit: {
    x: '100%',
    transition: createTransition(0.3),
  },
};

// List item animations
export const listItemVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -20,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: createTransition(0.3),
  },
};

// Counter animation (for numbers)
export const counterVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  show: { 
    opacity: 1, 
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    }
  },
};

// Path drawing animation (for SVG)
export const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { type: "spring", duration: 1.5, bounce: 0 },
      opacity: { duration: 0.01 },
    },
  },
};

// Success/Error toast animations
export const toastVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.3,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.5,
    transition: { duration: 0.2 },
  },
};

// Page transition with direction
export const pageTransitionWithDirection = (direction: number = 1): Variants => ({
  hidden: {
    x: direction * 100,
    opacity: 0,
  },
  show: {
    x: 0,
    opacity: 1,
    transition: createTransition(0.5),
  },
  exit: {
    x: direction * -100,
    opacity: 0,
    transition: createTransition(0.5),
  },
});

// Scroll-triggered animations
export const scrollReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: createTransition(0.6),
  },
};

// Export hover animations separately (not as Variants)
export const hoverScale = {
  scale: 1.05,
  transition: {
    duration: 0.3,
    ease: luxuryEasing,
  },
};

export const hoverLift = {
  y: -10,
  transition: {
    duration: 0.3,
    ease: luxuryEasing,
  },
};

export const hoverGlow = {
  boxShadow: '0 10px 30px rgba(249, 168, 212, 0.4)',
  transition: {
    duration: 0.3,
  },
};

export const cardHover = {
  scale: 1.02,
  y: -10,
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
  transition: {
    duration: 0.3,
    ease: luxuryEasing,
  },
};

export const pulseAnimation = {
  scale: [1, 1.05, 1],
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

export const shakeAnimation = {
  x: [0, -10, 10, -10, 10, 0],
  transition: {
    duration: 0.5,
    ease: "easeInOut",
  },
};

export const magneticEffect = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.1,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
    }
  },
};

export const parallaxScroll = (speed: number = 0.5) => ({
  y: [0, -100 * speed],
  transition: {
    duration: 1,
    ease: "linear",
  },
});

// Presets
export const springPreset = {
  type: "spring",
  stiffness: 100,
  damping: 20,
  mass: 1,
};

export const bouncePreset = {
  type: "spring",
  stiffness: 300,
  damping: 10,
  mass: 0.5,
};

export const smoothPreset = {
  duration: 0.6,
  ease: luxuryEasing,
};

// Export all as default object for convenience
const variants = {
  pageTransition,
  staggerContainer,
  fadeInUp,
  fadeIn,
  scaleIn,
  slideInLeft,
  slideInRight,
  textReveal,
  wordReveal,
  letterAnimation,
  flipIn,
  rotateIn,
  blurIn,
  gridContainer,
  modalVariants,
  backdropVariants,
  drawerVariants,
  listItemVariants,
  counterVariants,
  draw,
  toastVariants,
  pageTransitionWithDirection,
  scrollReveal,
  // Hover animations (non-Variants)
  hoverScale,
  hoverLift,
  hoverGlow,
  cardHover,
  pulseAnimation,
  shakeAnimation,
  magneticEffect,
  parallaxScroll,
  springPreset,
  bouncePreset,
  smoothPreset,
};

export default variants;