import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

// Mock data
const INITIAL_PRODUCTS = [
  { id: 1, title: 'Sony A7III Camera', price: 1500, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800', category: 'Electronics', sellerId: 101 },
  { id: 2, title: 'MacBook Pro M1', price: 1200, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800', category: 'Computers', sellerId: 102 },
  { id: 3, title: 'Herman Miller Chair', price: 800, image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800', category: 'Furniture', sellerId: 101 },
  { id: 4, title: 'Nintendo Switch', price: 250, image: 'https://images.unsplash.com/photo-1578301978693-85fa9c026f43?auto=format&fit=crop&q=80&w=800', category: 'Gaming', sellerId: 103 },
];

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null if not logged in
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);

  const login = (email, password) => {
    // Mock login
    setUser({ id: 101, email, name: email.split('@')[0] });
  };

  const logout = () => {
    setUser(null);
  };

  const addToCart = (product) => {
    if (!cart.find(item => item.id === product.id)) {
      setCart([...cart, product]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      sellerId: user?.id || 999
    };
    setProducts([newProduct, ...products]);
  };

  return (
    <AppContext.Provider value={{
      user, login, logout,
      products, addProduct,
      cart, addToCart, removeFromCart
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
