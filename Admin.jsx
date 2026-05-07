import React, { useState, useEffect, useCallback } from 'react';
import { loadProductsFromStorage, saveProductsToStorage, formatRupiah } from '../utils/data';
import { getProductImage } from '../utils/productImages';
import { useAuth } from '../context/AuthContext';
import './Admin.css';

export default function Admin() {
  const { user, isAdminUser } = useAuth();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [notification, setNotification] = useState('');
  const [notificationType, setNotificationType] = useState('success');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    image: '',
    fallbackImage: '',
    desc: '',
    specKegunaan: '',
    specBrand: '',
    specLain: ''
  });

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

  const showNotification = useCallback((message, type = 'success') => {
    setNotification(message);
    setNotificationType(type);
    setTimeout(() => setNotification(''), 3500);
  }, []);

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingId(product.id);
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price.toString(),
        stock: product.stock.toString(),
        image: product.image || '',
        fallbackImage: product.fallbackImage || '',
        desc: product.desc,
        specKegunaan: product.specs['Kegunaan Utama'] || '',
        specBrand: product.specs['Mesin/Brand'] || '',
        specLain: product.specs['Info Tambahan'] || ''
      });
    } else {
      setEditingId(null);
      setFormData({
        name: '',
        category: '',
        price: '',
        stock: '',
        image: '',
        fallbackImage: '',
        desc: '',
        specKegunaan: '',
        specBrand: '',
        specLain: ''
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.category || !formData.desc) {
      showNotification('Harap lengkapi field wajib (Nama, Kategori, Deskripsi)!', 'error');
      return;
    }

    const price = parseInt(formData.price);
    const stock = parseInt(formData.stock);

    if (isNaN(price) || price <= 0) {
      showNotification('Harga harus lebih dari 0!', 'error');
      return;
    }

    if (isNaN(stock) || stock < 0) {
      showNotification('Stok tidak boleh negatif!', 'error');
      return;
    }

    const newProduct = {
      id: editingId || (products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1),
      name: formData.name,
      category: formData.category,
      price: price,
      stock: stock,
      image: formData.image || 'https://images.unsplash.com/photo-1592666142777-66a7b74f3df9?q=80&w=600&auto=format&fit=crop',
      fallbackImage: formData.fallbackImage || 'product.png',
      desc: formData.desc,
      rating: editingId ? products.find(p => p.id === editingId)?.rating || 5.0 : 5.0,
      reviews: editingId ? products.find(p => p.id === editingId)?.reviews || 0 : 0,
      specs: {
        'Kegunaan Utama': formData.specKegunaan
      }
    };

    if (formData.specBrand) newProduct.specs['Mesin/Brand'] = formData.specBrand;
    if (formData.specLain) newProduct.specs['Info Tambahan'] = formData.specLain;

    let updatedProducts;
    if (editingId) {
      updatedProducts = products.map(p => p.id === editingId ? newProduct : p);
      showNotification('✓ Produk berhasil diperbarui!', 'success');
    } else {
      updatedProducts = [...products, newProduct];
      showNotification('✓ Produk berhasil ditambahkan!', 'success');
    }

    saveProductsToStorage(updatedProducts);
    setProducts(updatedProducts);
    handleCloseModal();
  };

  const handleDeleteRequest = (product) => {
    setDeleteConfirm(product);
  };

  const handleDeleteConfirm = () => {
    if (!deleteConfirm) return;
    const updatedProducts = products.filter(p => p.id !== deleteConfirm.id);
    saveProductsToStorage(updatedProducts);
    setProducts(updatedProducts);
    showNotification('✓ Produk berhasil dihapus!', 'success');
    setDeleteConfirm(null);
  };

  const handleDeleteCancel = () => {
    setDeleteConfirm(null);
  };



  const totalCount = filteredProducts.length;
  const totalStock = filteredProducts.reduce((sum, p) => sum + (p.stock || 0), 0);
  const totalValue = filteredProducts.reduce((sum, p) => sum + (p.price * (p.stock || 0)), 0);
  const lowStockCount = filteredProducts.filter(p => p.stock < 5).length;

  return (
    <div className="admin-page">
      <div className="admin-container">
        {/* Notification */}
        {notification && (
          <div className={`notification ${notificationType}`}>
            {notification}
          </div>
        )}

        {/* Header */}
        <div className="admin-header">
          <h2>Manajemen Produk</h2>
          <button className="btn btn-primary" onClick={() => handleOpenModal()}>
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ verticalAlign: 'middle', marginRight: '8px' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path>
            </svg>
            Tambah Produk Baru
          </button>
        </div>

        {/* Search & Filter */}
        <div className="search-filter-bar">
          <input
            type="text"
            placeholder="Cari nama atau kategori produk..."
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

        {/* Stats */}
        <div className="stats-bar">
          <div className="stat-item">
            <div className="stat-icon">
              <svg width="26" height="26" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
            </div>
            <div className="stat-content">
              <div className="stat-label">Total Produk</div>
              <div className="stat-value">{totalCount}</div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">
              <svg width="26" height="26" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
            </div>
            <div className="stat-content">
              <div className="stat-label">Total Stok</div>
              <div className="stat-value">{totalStock}</div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">
              <svg width="26" height="26" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <div className="stat-content">
              <div className="stat-label">Total Nilai Inventaris</div>
              <div className="stat-value">{formatRupiah(totalValue)}</div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="table-container">
          {filteredProducts.length > 0 ? (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Gambar</th>
                  <th>Nama Produk</th>
                  <th>Kategori</th>
                  <th>Harga</th>
                  <th>Stok</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product, index) => (
                  <tr key={product.id} style={{ animationDelay: `${index * 0.03}s` }}>
                    <td style={{ color: 'var(--admin-text-muted)', fontWeight: 500, fontSize: '0.85rem' }}>
                      #{product.id}
                    </td>
                    <td>
                      <img
                        src={getProductImage(product) || product.image}
                        onError={(e) => {
                          if (e.target.src !== product.image) {
                            e.target.src = product.image;
                          }
                        }}
                        alt={product.name}
                        style={{ 
                          width: '44px', 
                          height: '44px', 
                          objectFit: 'cover', 
                          borderRadius: '10px',
                          border: '2px solid var(--admin-border)'
                        }}
                      />
                    </td>
                    <td><strong>{product.name}</strong></td>
                    <td>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        background: 'var(--admin-surface-3)',
                        color: 'var(--admin-text-secondary)',
                        border: '1px solid var(--admin-border)',
                        whiteSpace: 'nowrap',
                      }}>
                        {product.category}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--admin-accent-light)' }}>
                      {formatRupiah(product.price)}
                    </td>
                    <td>
                      <span 
                        className={`stock-badge-readonly ${product.stock === 0 ? 'low-stock-pulse' : ''}`}
                        style={{
                          background: product.stock === 0 ? 'rgba(244, 63, 94, 0.15)' : product.stock < 5 ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                          color: product.stock === 0 ? '#fb7185' : product.stock < 5 ? '#fbbf24' : '#34d399',
                          padding: '6px 16px',
                          borderRadius: '20px',
                          fontSize: '0.9rem',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          border: `1px solid ${product.stock === 0 ? 'rgba(244, 63, 94, 0.25)' : product.stock < 5 ? 'rgba(245, 158, 11, 0.25)' : 'rgba(16, 185, 129, 0.25)'}`,
                        }}
                      >
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                        </svg>
                        {product.stock} unit
                      </span>
                    </td>
                    <td className="action-btns">
                      <button 
                        className="btn btn-primary btn-sm btn-icon"
                        onClick={() => handleOpenModal(product)}
                        title="Edit Produk"
                      >
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                        Edit
                      </button>
                      <button 
                        className="btn btn-outline btn-sm btn-icon"
                        onClick={() => handleDeleteRequest(product)}
                        title="Hapus Produk"
                      >
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">
                <svg width="36" height="36" fill="none" stroke="var(--admin-text-muted)" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
              </div>
              <p>Tidak ada produk yang ditemukan</p>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="confirm-overlay" onClick={handleDeleteCancel}>
          <div className="confirm-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="confirm-icon">
              <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            </div>
            <h3>Hapus Produk?</h3>
            <p>
              Apakah Anda yakin ingin menghapus <span className="confirm-name">"{deleteConfirm.name}"</span>?
              <br/>Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="confirm-actions">
              <button className="btn-cancel" onClick={handleDeleteCancel}>
                Batal
              </button>
              <button className="btn-delete" onClick={handleDeleteConfirm}>
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Form Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingId ? '✏️ Edit Produk' : '➕ Tambah Produk Baru'}</h3>
              <button className="close-btn" onClick={handleCloseModal}>&times;</button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-section-title">Informasi Dasar</div>

              <div className="form-group">
                <label>Nama Produk <span className="required">*</span></label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Masukkan nama produk..."
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Kategori <span className="required">*</span></label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    placeholder="Cth: Traktor"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Harga (Rp) <span className="required">*</span></label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0"
                    required
                    min="0"
                  />
                </div>
                <div className="form-group">
                  <label>Stok <span className="required">*</span></label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    placeholder="0"
                    required
                    min="0"
                  />
                </div>
              </div>

              <div className="form-section-title">Media</div>

              <div className="form-row">
                <div className="form-group">
                  <label>URL Gambar Utama</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="https://..."
                  />
                </div>
                <div className="form-group">
                  <label>URL Gambar Fallback</label>
                  <input
                    type="text"
                    name="fallbackImage"
                    value={formData.fallbackImage}
                    onChange={handleInputChange}
                    placeholder="nama.jpg"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Deskripsi <span className="required">*</span></label>
                <textarea
                  name="desc"
                  value={formData.desc}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Jelaskan produk secara detail..."
                  required
                ></textarea>
              </div>

              <div className="form-section-title">Spesifikasi Teknis</div>

              <div className="form-group">
                <label>Kegunaan Utama</label>
                <textarea
                  name="specKegunaan"
                  value={formData.specKegunaan}
                  onChange={handleInputChange}
                  rows="2"
                  placeholder="Deskripsikan kegunaan utama produk..."
                ></textarea>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Mesin/Brand</label>
                  <input
                    type="text"
                    name="specBrand"
                    value={formData.specBrand}
                    onChange={handleInputChange}
                    placeholder="Cth: Honda GX200"
                  />
                </div>
                <div className="form-group">
                  <label>Info Tambahan</label>
                  <input
                    type="text"
                    name="specLain"
                    value={formData.specLain}
                    onChange={handleInputChange}
                    placeholder="Cth: Berat 50kg"
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={handleCloseModal}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Perbarui Produk' : 'Simpan Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
