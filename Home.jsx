import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { loadProductsFromStorage } from '../utils/data';
import { useAuth } from '../context/AuthContext';
import './Home.css';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const { user, isAuthenticated, isAdminUser } = useAuth();

  useEffect(() => {
    const products = loadProductsFromStorage();
    setAllProducts(products);
    setFeaturedProducts(products.slice(0, 6));
  }, []);

  // Stats for logged-in user dashboard
  const totalProducts = allProducts.length;
  const totalCategories = [...new Set(allProducts.map(p => p.category))].length;
  const lowStockCount = allProducts.filter(p => (p.stock || 0) < 5).length;
  const outOfStockCount = allProducts.filter(p => (p.stock || 0) === 0).length;

  return (
    <div className="home-page">
      {isAuthenticated ? (
        /* ========== LOGGED IN VIEW ========== */
        <>
          {/* Personalized Welcome Banner */}
          <section className="home-welcome-banner">
            <div className="home-welcome-bg">
              <div className="home-welcome-shape home-welcome-shape-1" />
              <div className="home-welcome-shape home-welcome-shape-2" />
              <div className="home-welcome-shape home-welcome-shape-3" />
            </div>
            <div className="container">
              <div className="home-welcome-content">
                <div className="home-welcome-text">
                  <div className="home-welcome-badge">
                    {isAdminUser ? '👑 Administrator' : '👤 Member'}
                  </div>
                  <h1>
                    Selamat Datang Kembali, <span className="home-welcome-name">{user?.username}</span>! 👋
                  </h1>
                  <p>
                    {isAdminUser
                      ? 'Kelola produk, pantau inventaris, dan monitor aktivitas toko dari dashboard Anda.'
                      : 'Jelajahi koleksi mesin pertanian terbaru dan temukan produk yang Anda butuhkan.'
                    }
                  </p>
                  <div className="home-welcome-actions">
                    {isAdminUser && (
                      <Link to="/admin" className="home-welcome-btn home-welcome-btn-primary">
                        ⚙️ Buka Dashboard Admin
                      </Link>
                    )}
                    <Link to="/products" className="home-welcome-btn home-welcome-btn-secondary">
                      📦 Lihat Katalog
                    </Link>
                  </div>
                </div>
                <div className="home-welcome-illustration">
                  <div className="home-welcome-emoji-big">🚜</div>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Stats Cards */}
          {isAdminUser && (
            <section className="home-stats-section">
              <div className="container">
                <div className="home-stats-grid">
                  <div className="home-stat-card home-stat-products">
                    <div className="home-stat-icon">📦</div>
                    <div className="home-stat-info">
                      <span className="home-stat-number">{totalProducts}</span>
                      <span className="home-stat-label">Total Produk</span>
                    </div>
                  </div>
                  <div className="home-stat-card home-stat-categories">
                    <div className="home-stat-icon">🏷️</div>
                    <div className="home-stat-info">
                      <span className="home-stat-number">{totalCategories}</span>
                      <span className="home-stat-label">Kategori</span>
                    </div>
                  </div>
                  <div className="home-stat-card home-stat-lowstock">
                    <div className="home-stat-icon">⚠️</div>
                    <div className="home-stat-info">
                      <span className="home-stat-number">{lowStockCount}</span>
                      <span className="home-stat-label">Stok Rendah</span>
                    </div>
                  </div>
                  <div className="home-stat-card home-stat-outofstock">
                    <div className="home-stat-icon">🚫</div>
                    <div className="home-stat-info">
                      <span className="home-stat-number">{outOfStockCount}</span>
                      <span className="home-stat-label">Stok Habis</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Featured Products */}
          <section className="home-featured-section">
            <div className="container">
              <div className="home-section-header">
                <div>
                  <h2>🌟 Rekomendasi untuk Anda</h2>
                  <p>Produk pilihan yang cocok untuk kebutuhan pertanian Anda</p>
                </div>
                <Link to="/products" className="home-section-link">
                  Lihat Semua →
                </Link>
              </div>
              <div className="products-grid">
                {featuredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>

          {/* Quick Actions for Admin */}
          {isAdminUser && (
            <section className="home-quick-actions">
              <div className="container">
                <h2>⚡ Aksi Cepat</h2>
                <div className="home-actions-grid">
                  <Link to="/admin" className="home-action-card">
                    <div className="home-action-icon">📝</div>
                    <h3>Kelola Produk</h3>
                    <p>Tambah, edit, atau hapus produk dari inventaris</p>
                  </Link>
                  <Link to="/products" className="home-action-card">
                    <div className="home-action-icon">👀</div>
                    <h3>Preview Toko</h3>
                    <p>Lihat tampilan toko dari sisi pelanggan</p>
                  </Link>
                  <Link to="/admin" className="home-action-card">
                    <div className="home-action-icon">📊</div>
                    <h3>Monitor Stok</h3>
                    <p>Pantau ketersediaan dan kelola stok produk</p>
                  </Link>
                </div>
              </div>
            </section>
          )}
        </>
      ) : (
        /* ========== GUEST VIEW ========== */
        <>
          {/* Hero Section - Enhanced for guests */}
          <section className="hero">
            <div className="hero-bg-shapes">
              <div className="hero-shape hero-shape-1" />
              <div className="hero-shape hero-shape-2" />
              <div className="hero-shape hero-shape-3" />
            </div>
            <div className="hero-content">
              <div className="hero-badge">🌾 Platform Mesin Pertanian #1 Indonesia</div>
              <h1>Solusi Mesin Pertanian <span className="hero-highlight">Modern</span></h1>
              <p>Tingkatkan produktivitas pertanian Anda dengan teknologi mesin terkini dari Berkat Teknik. Temukan lebih dari 50+ produk berkualitas tinggi.</p>
              <div className="hero-buttons">
                <Link to="/products" className="hero-btn hero-btn-primary">
                  📦 Lihat Katalog
                </Link>
                <Link to="/login" className="hero-btn hero-btn-secondary">
                  🔐 Masuk/Daftar
                </Link>
              </div>
              <div className="hero-trust-indicators">
                <div className="hero-trust-item">
                  <span className="hero-trust-number">50+</span>
                  <span className="hero-trust-label">Produk</span>
                </div>
                <div className="hero-trust-divider" />
                <div className="hero-trust-item">
                  <span className="hero-trust-number">1000+</span>
                  <span className="hero-trust-label">Pelanggan</span>
                </div>
                <div className="hero-trust-divider" />
                <div className="hero-trust-item">
                  <span className="hero-trust-number">4.8★</span>
                  <span className="hero-trust-label">Rating</span>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Banner for guests */}
          <section className="home-cta-banner">
            <div className="container">
              <div className="home-cta-content">
                <div className="home-cta-text">
                  <h3>🎉 Bergabung Sekarang!</h3>
                  <p>Masuk untuk mendapatkan pengalaman berbelanja yang lebih personal dan akses ke fitur eksklusif.</p>
                </div>
                <Link to="/login" className="home-cta-btn">
                  Masuk Sekarang →
                </Link>
              </div>
            </div>
          </section>

          {/* Featured Products */}
          <section className="home-featured-section">
            <div className="container">
              <div className="home-section-header">
                <div>
                  <h2>🌟 Produk Unggulan</h2>
                  <p>Pilihan terbaik mesin pertanian untuk kebutuhan Anda</p>
                </div>
                <Link to="/products" className="home-section-link">
                  Lihat Semua →
                </Link>
              </div>
              <div className="products-grid">
                {featuredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: '32px' }}>
                <Link to="/products" className="btn btn-primary" style={{ padding: '12px 32px', fontSize: '1rem' }}>
                  Jelajahi Semua Produk
                </Link>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="features-section">
            <div className="container">
              <h2 style={{ marginBottom: '12px', textAlign: 'center' }}>Mengapa Pilih Kami?</h2>
              <p style={{ textAlign: 'center', color: 'var(--gray-dark)', marginBottom: '40px' }}>
                Berkat Teknik memberikan layanan terbaik untuk kebutuhan mesin pertanian Anda
              </p>
              <div className="features-grid">
                <div className="feature-item">
                  <div className="feature-icon">🔧</div>
                  <h3>Kualitas Terjamin</h3>
                  <p>Semua mesin melalui quality control ketat dan dilengkapi garansi resmi</p>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🚚</div>
                  <h3>Pengiriman Cepat</h3>
                  <p>Layanan pengiriman ke seluruh Indonesia dengan packaging aman</p>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">💬</div>
                  <h3>Dukungan Teknis</h3>
                  <p>Tim profesional siap membantu setup, maintenance, dan konsultasi gratis</p>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">💰</div>
                  <h3>Harga Kompetitif</h3>
                  <p>Penawaran harga terbaik dengan berbagai pilihan cicilan</p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
