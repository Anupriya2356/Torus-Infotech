import React, { createContext, useState, useContext, useEffect } from 'react';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  // Load wishlist from localStorage on startup
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('fusionWishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persist wishlist to localStorage on every change
  useEffect(() => {
    localStorage.setItem('fusionWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Add full product object to wishlist
  const addToWishlist = (product) => {
    if (!product) return;
    const id = product._id || product.id;
    if (!id) return;
    setWishlist(prev => {
      const alreadyExists = prev.some(p => (p._id || p.id) === id);
      if (alreadyExists) return prev;
      return [...prev, { ...product, _id: id, id }];
    });
  };

  // Remove product by id
  const removeFromWishlist = (productId) => {
    setWishlist(prev =>
      prev.filter(p => (p._id || p.id) !== productId)
    );
  };

  // Check if a product is wishlisted
  const isWishlisted = (productId) =>
    wishlist.some(p => (p._id || p.id) === productId);

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist, isWishlisted }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);