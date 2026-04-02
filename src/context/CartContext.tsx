// src/context/CartContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  id: number;
  name: string;
  designer?: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  image: string;
  selectedSize?: string;
  selectedColor?: string;
  maxQuantity?: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: any, quantity?: number, size?: string, color?: string) => void;
  removeFromCart: (productId: number, size?: string, color?: string) => void;
  updateQuantity: (productId: number, quantity: number, size?: string, color?: string) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getSubtotal: () => number;
  isInCart: (productId: number, size?: string, color?: string) => boolean;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'gashluxe_cart';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load cart');
        localStorage.removeItem(CART_STORAGE_KEY);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  
  // Add to cart
  const addToCart = (product: any, quantity: number = 1, size?: string, color?: string) => {
    setItems(prev => {
      // Check if item exists with same size/color
      const existingIndex = prev.findIndex(item => 
        item.id === product.id && 
        item.selectedSize === size && 
        item.selectedColor === color
      );

      if (existingIndex > -1) {
        // Update existing item
        const updated = [...prev];
        const maxQuantity = product.maxQuantity || 10;
        const newQuantity = updated[existingIndex].quantity + quantity;
        
        if (newQuantity <= maxQuantity) {
          updated[existingIndex].quantity = newQuantity;
        }
        
        return updated;
      } else {
        // Add new item
        return [...prev, {
          id: product.id,
          name: product.name,
          designer: product.designer,
          price: product.price,
          originalPrice: product.originalPrice,
          quantity: quantity,
          image: product.image,
          selectedSize: size,
          selectedColor: color,
          maxQuantity: product.maxQuantity || 10
        }];
      }
    });
  };

  // Remove from cart
  const removeFromCart = (productId: number, size?: string, color?: string) => {
    setItems(prev => prev.filter(item => 
      !(item.id === productId && 
        item.selectedSize === size && 
        item.selectedColor === color)
    ));
  };

  // Update quantity
  const updateQuantity = (productId: number, quantity: number, size?: string, color?: string) => {
    if (quantity < 1) return;
    
    setItems(prev => prev.map(item => {
      if (item.id === productId && item.selectedSize === size && item.selectedColor === color) {
        const maxQuantity = item.maxQuantity || 10;
        return { ...item, quantity: Math.min(quantity, maxQuantity) };
      }
      return item;
    }));
  };

  // Clear entire cart
  const clearCart = () => {
    setItems([]);
  };

  // Get total number of items
  const getItemCount = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  // Calculate subtotal
  const getSubtotal = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // Check if item is in cart (with specific size/color)
  const isInCart = (productId: number, size?: string, color?: string) => {
    return items.some(item => 
      item.id === productId && 
      item.selectedSize === size && 
      item.selectedColor === color
    );
  };

  const cartCount = getItemCount();

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getItemCount,
      getSubtotal,
      isInCart,
      cartCount,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};