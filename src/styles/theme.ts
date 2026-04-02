// src/styles/theme.ts
export const theme = {
  colors: {
    // Primary Luxe Palette - Feminine & Sophisticated
    primary: {
      main: '#F9A8D4', // Soft pink
      light: '#FFD9E8', // Blush
      dark: '#E85C9F', // Deeper pink
      rgb: '249, 168, 212',
    },
    secondary: {
      main: '#D4AF37', // Gold
      light: '#F4E5B9', // Champagne
      dark: '#AA8C2C', // Antique gold
      rgb: '212, 175, 55',
    },
    accent: {
      peach: '#FFC8A2', // Soft peach
      rose: '#F8C3CD', // Rose gold tint
      cream: '#FFF5E6', // Cream
      champagne: '#F7E7CE', // Champagne
    },
    
    // Neutrals
    neutral: {
      white: '#FFFFFF',
      offWhite: '#FAF9F6',
      cream: '#FDF3E7',
      lightGray: '#F5F5F5',
      gray: '#E5E5E5',
      darkGray: '#8A8A8A',
      charcoal: '#2C2C2C',
      black: '#1A1A1A',
    },
    
    // Gradients
    gradients: {
      goldToPeach: 'linear-gradient(135deg, #D4AF37 0%, #F9A8D4 50%, #FFC8A2 100%)',
      pinkLuxe: 'linear-gradient(135deg, #F9A8D4 0%, #FFC8A2 100%)',
      roseGold: 'linear-gradient(135deg, #F8C3CD 0%, #D4AF37 100%)',
      champagne: 'linear-gradient(135deg, #F7E7CE 0%, #FFF5E6 100%)',
      darkLuxe: 'linear-gradient(135deg, #1A1A1A 0%, #2C2C2C 100%)',
    },
    
    // Semantic
    text: {
      primary: '#1A1A1A',
      secondary: '#2C2C2C',
      light: '#FAF9F6',
      muted: '#8A8A8A',
      gold: '#D4AF37',
      pink: '#F9A8D4',
    },
    
    background: {
      primary: '#FFFFFF',
      secondary: '#FAF9F6',
      dark: '#1A1A1A',
      overlay: 'rgba(0, 0, 0, 0.5)',
      glass: 'rgba(255, 255, 255, 0.1)',
    },
    
    // Status
    status: {
      success: '#4CAF50',
      warning: '#FFC107',
      error: '#F44336',
      info: '#2196F3',
    },
  },
  
  typography: {
    fonts: {
      heading: '"Playfair Display", serif',
      body: '"Montserrat", sans-serif',
      accent: '"Cormorant Garamond", serif',
    },
    weights: {
      light: 300,
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
      extraBold: 800,
      black: 900,
    },
    sizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
      '7xl': '4.5rem',
      '8xl': '6rem',
      '9xl': '8rem',
    },
    lineHeights: {
      none: 1,
      tight: 1.25,
      snug: 1.375,
      normal: 1.5,
      relaxed: 1.625,
      loose: 2,
    },
    letterSpacing: {
      tighter: '-0.05em',
      tight: '-0.025em',
      normal: '0',
      wide: '0.025em',
      wider: '0.05em',
      widest: '0.1em',
    },
  },
  
  spacing: {
    0: '0',
    px: '1px',
    0.5: '0.125rem',
    1: '0.25rem',
    1.5: '0.375rem',
    2: '0.5rem',
    2.5: '0.625rem',
    3: '0.75rem',
    3.5: '0.875rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    7: '1.75rem',
    8: '2rem',
    9: '2.25rem',
    10: '2.5rem',
    11: '2.75rem',
    12: '3rem',
    14: '3.5rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
    28: '7rem',
    32: '8rem',
    36: '9rem',
    40: '10rem',
    44: '11rem',
    48: '12rem',
    52: '13rem',
    56: '14rem',
    60: '15rem',
    64: '16rem',
    72: '18rem',
    80: '20rem',
    96: '24rem',
  },
  
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    none: 'none',
    pink: '0 4px 14px 0 rgba(249, 168, 212, 0.4)',
    gold: '0 4px 14px 0 rgba(212, 175, 55, 0.4)',
    rose: '0 4px 14px 0 rgba(248, 195, 205, 0.4)',
  },
  
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    base: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px',
  },
  
  breakpoints: {
    xs: '320px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  
  transitions: {
    default: '0.3s ease-in-out',
    fast: '0.15s ease-in-out',
    slow: '0.6s ease-in-out',
    bounce: '0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
  
  zIndex: {
    hide: -1,
    auto: 'auto',
    base: 0,
    docked: 10,
    dropdown: 1000,
    sticky: 1100,
    banner: 1200,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    skipLink: 1600,
    toast: 1700,
    tooltip: 1800,
  },
};

export type Theme = typeof theme;