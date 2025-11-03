'use client';

import { useState, useEffect } from 'react';
import ProductList from './ProductList';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import CartSummary from './CartSummary';
import StatusMessage from './StatusMessage';

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1500);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        setProducts(data);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const categories = [...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const priceMatch = product.price <= maxPrice;
    return categoryMatch && priceMatch;
  });

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleDecrement = (productId) => {
    setCart((prevCart) => {
      const item = prevCart.find((i) => i.id === productId);
      if (item.quantity === 1) {
        return prevCart.filter((i) => i.id !== productId);
      }
      return prevCart.map((i) =>
        i.id === productId ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  const handleReset = () => {
    setCart([]);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="header-title">Mini-Storefront</h1>
          <p className="header-subtitle">Browse and shop our products</p>
        </div>
      </header>

      <div className="main-content">
        <div className="layout-grid">
          <aside className="sidebar">
            <div className="filters-container">
              <h2 className="section-title">Filters</h2>
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
              <PriceFilter
                maxPrice={maxPrice}
                onMaxPriceChange={setMaxPrice}
              />
            </div>
            <CartSummary
              cart={cart}
              onDecrement={handleDecrement}
              onReset={handleReset}
            />
          </aside>

          <main className="products-area">
            <StatusMessage
              loading={loading}
              error={error}
              isEmpty={!loading && !error && filteredProducts.length === 0}
            />
            {!loading && !error && filteredProducts.length > 0 && (
              <ProductList
                products={filteredProducts}
                onAddToCart={handleAddToCart}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}