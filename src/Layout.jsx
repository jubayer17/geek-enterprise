import React, { useState, createContext, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/navigation/Footer';

// Cart Context
export const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export default function Layout({ children }) {
  const [cart, setCart] = useState([]);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const addToCart = (product, quantity) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <style>{`
          :root {
            --gradient-gifts: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
            --gradient-events: linear-gradient(135deg, #f97316 0%, #ef4444 100%);
            --gradient-interior: linear-gradient(135deg, #10b981 0%, #14b8a6 100%);
            --gradient-apparel: linear-gradient(135deg, #6366f1 0%, #06b6d4 100%);
          }
          
          .glass-effect {
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
          }
          
          .text-gradient-gifts {
            background: var(--gradient-gifts);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .text-gradient-events {
            background: var(--gradient-events);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .text-gradient-interior {
            background: var(--gradient-interior);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .text-gradient-apparel {
            background: var(--gradient-apparel);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
        `}</style>
        <Navbar />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </div>
    </CartContext.Provider>
  );
}