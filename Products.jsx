import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { loadProductsFromStorage } from '../utils/data';
import './Products.css';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    const allProducts = loadProductsFromStorage();
    setProducts(allProducts);
    setFilteredProducts(allProducts);
    
    const uniqueCategories = [...new Set(allProducts.map(p => p.category))];
    setCategories(uniqueCategories);
  }, []);

  useEffect(() => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  }, [searchTerm, selectedCategory, products]);

  return (
    <div className="products-page">
      <div className="container">
        <h1 style={{ marginBottom: '32px' }}>Katalog Produk</h1>

        {/* Search & Filter */}
        <div className="search-filter-bar">
          <input
            type="text"
            placeholder="Cari produk..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            <option value="">Semua Kategori</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <button 
            onClick={() => { setSearchTerm(''); setSelectedCategory(''); }}
            className="btn btn-outline"
          >
            Reset
          </button>
        </div>

        {/* Results Info */}
        <div style={{ marginBottom: '24px', color: 'var(--gray-dark)', fontSize: '0.95rem' }}>
          Menampilkan {filteredProducts.length} dari {products.length} produk
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--gray-md)' }}>
            <p style={{ fontSize: '1.1rem' }}>Tidak ada produk yang ditemukan</p>
          </div>
        )}
      </div>
    </div>
  );
}
