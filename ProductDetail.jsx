import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { loadProductsFromStorage, formatRupiah } from '../utils/data';
import { getProductImage } from '../utils/productImages';
import { getReviewsByProductId, addReview, getAverageRating } from '../utils/reviews';
import { useAuth } from '../context/AuthContext';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [notification, setNotification] = useState('');
  const [notificationType, setNotificationType] = useState('success');

  const productId = parseInt(id);

  const loadData = useCallback(() => {
    const products = loadProductsFromStorage();
    const found = products.find(p => p.id === productId);
    
    if (found) {
      setProduct(found);
      setReviews(getReviewsByProductId(productId));
    } else {
      setNotFound(true);
    }
  }, [productId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const showNotification = (message, type = 'success') => {
    setNotification(message);
    setNotificationType(type);
    setTimeout(() => setNotification(''), 3500);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      showNotification('Silakan login terlebih dahulu untuk memberikan ulasan!', 'error');
      return;
    }

    if (!reviewText.trim()) {
      showNotification('Ulasan tidak boleh kosong!', 'error');
      return;
    }

    if (reviewText.trim().length < 10) {
      showNotification('Ulasan minimal 10 karakter!', 'error');
      return;
    }

    const newReview = {
      productId: productId,
      userId: user.userId || 'USR-UNKNOWN',
      username: user.username,
      rating: reviewRating,
      text: reviewText.trim()
    };

    addReview(newReview);
    setReviews(getReviewsByProductId(productId));
    setReviewText('');
    setReviewRating(5);
    showNotification('✓ Ulasan berhasil ditambahkan! Terima kasih atas feedback Anda.', 'success');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderStars = (rating, size = 16) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i < rating ? '#fbbf24' : '#374151'} stroke={i < rating ? '#fbbf24' : '#4b5563'} strokeWidth="1.5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ));
  };

  const renderInteractiveStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <button
        key={i}
        type="button"
        className="star-button"
        onMouseEnter={() => setHoverRating(i + 1)}
        onMouseLeave={() => setHoverRating(0)}
        onClick={() => setReviewRating(i + 1)}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" 
          fill={(hoverRating || reviewRating) > i ? '#fbbf24' : '#374151'} 
          stroke={(hoverRating || reviewRating) > i ? '#fbbf24' : '#4b5563'} 
          strokeWidth="1.5"
          style={{ transition: 'all 0.2s ease', transform: (hoverRating || reviewRating) > i ? 'scale(1.1)' : 'scale(1)' }}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      </button>
    ));
  };

  const avgRating = getAverageRating(productId);

  if (notFound) {
    return (
      <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2>Produk tidak ditemukan!</h2>
      </div>
    );
  }

  if (!product) {
    return <div className="container" style={{ padding: '60px 20px' }}>Loading...</div>;
  }

  const phone = '6285800166753';
  const text = encodeURIComponent(`Halo Admin Berkat Teknik, saya berminat untuk simulasi pembelian produk: *${product.name}* (Kategori: ${product.category}) seharga ${formatRupiah(product.price)}. Mohon info lebih lanjut.`);
  const waLink = `https://wa.me/${phone}?text=${text}`;

  const localImage = getProductImage(product);

  return (
    <div className="product-detail-page">
      {/* Notification */}
      {notification && (
        <div className={`review-notification ${notificationType}`}>
          {notification}
        </div>
      )}

      <div className="container">
        <div className="detail-grid">
          {/* Image */}
          <div className="detail-image">
            <img 
              src={localImage || product.image} 
              onError={(e) => {
                if (e.target.src !== product.image) {
                  e.target.src = product.image;
                }
              }}
              alt={product.name}
            />
          </div>

          {/* Info */}
          <div className="detail-info">
            <div className="detail-category">{product.category}</div>
            <h1 className="detail-title">{product.name}</h1>
            
            <div className="detail-rating">
              <div className="rating-stars">
                {renderStars(Math.round(reviews.length > 0 ? parseFloat(avgRating) : 0))}
              </div>
              <span className="rating-number">
                {reviews.length > 0 ? avgRating : '0'}
              </span>
              <span className="rating-count">
                ({reviews.length} ulasan)
              </span>
            </div>

            <div className="detail-price">{formatRupiah(product.price)}</div>

            <div className="detail-stock">
              <strong>Sisa Stok:</strong> 
              <span style={{ color: product.stock > 0 ? 'var(--dark-green)' : 'var(--danger)', fontWeight: 600, marginLeft: '8px' }}>
                {product.stock} unit
              </span>
            </div>

            <div className="detail-actions">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '12px 24px' }}>
                💬 Hubungi via WhatsApp
              </a>
              {product.stock === 0 && (
                <p style={{ color: 'var(--danger)', fontWeight: 600 }}>Produk sedang tidak tersedia</p>
              )}
            </div>

            <div className="detail-description">
              <h3>Deskripsi Produk</h3>
              <p>{product.desc}</p>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="detail-specs-section">
          <h2>Spesifikasi Teknis</h2>
          <div className="specs-grid">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="spec-item">
                <div className="spec-param">{key}</div>
                <div className="spec-value">{value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== REVIEWS SECTION ===== */}
        <div className="reviews-section">
          <div className="reviews-header">
            <h2>
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Ulasan Pelanggan
            </h2>
            <div className="reviews-summary">
              <div className="summary-rating-big">
                {reviews.length > 0 ? avgRating : '0'}
              </div>
              <div className="summary-details">
                <div className="summary-stars">
                  {renderStars(Math.round(reviews.length > 0 ? parseFloat(avgRating) : 0), 18)}
                </div>
                <span className="summary-count">
                  {reviews.length} ulasan
                </span>
              </div>
            </div>
          </div>

          {/* Review Form */}
          <div className="review-form-card">
            <h3>
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              Tulis Ulasan Anda
            </h3>
            
            {!isAuthenticated ? (
              <div className="login-prompt">
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <p>Silakan <a href="/login">login</a> terlebih dahulu untuk memberikan ulasan.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview}>
                <div className="form-user-info">
                  <div className="user-info-item">
                    <span className="info-label">User ID</span>
                    <span className="info-value">{user.userId || 'N/A'}</span>
                  </div>
                  <div className="user-info-item">
                    <span className="info-label">Username</span>
                    <span className="info-value">{user.username}</span>
                  </div>
                </div>

                <div className="rating-input-group">
                  <label>Rating</label>
                  <div className="interactive-stars">
                    {renderInteractiveStars()}
                    <span className="rating-label">
                      {reviewRating === 1 ? 'Sangat Buruk' : 
                       reviewRating === 2 ? 'Buruk' : 
                       reviewRating === 3 ? 'Cukup' : 
                       reviewRating === 4 ? 'Baik' : 'Sangat Baik'}
                    </span>
                  </div>
                </div>

                <div className="review-textarea-group">
                  <label>Ulasan</label>
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Bagikan pengalaman Anda menggunakan produk ini... (min. 10 karakter)"
                    rows="4"
                    maxLength={500}
                  ></textarea>
                  <div className="char-count">{reviewText.length}/500</div>
                </div>

                <button type="submit" className="btn-submit-review">
                  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Kirim Ulasan
                </button>
              </form>
            )}
          </div>

          {/* Reviews List */}
          <div className="reviews-list">
            {reviews.length > 0 ? (
              reviews.slice().reverse().map((review, index) => (
                <div key={review.id} className="review-card" style={{ animationDelay: `${index * 0.08}s` }}>
                  <div className="review-card-header">
                    <div className="reviewer-avatar">
                      {review.username.charAt(0).toUpperCase()}
                    </div>
                    <div className="reviewer-info">
                      <div className="reviewer-name">{review.username}</div>
                      <div className="reviewer-meta">
                        <span className="reviewer-id" title="Review ID">
                          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"/></svg>
                          {review.id}
                        </span>
                        <span className="reviewer-user-id" title="User ID">
                          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                          {review.userId}
                        </span>
                      </div>
                    </div>
                    <div className="review-rating-badge">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      {review.rating}.0
                    </div>
                  </div>

                  <div className="review-stars-row">
                    {renderStars(review.rating, 14)}
                  </div>

                  <p className="review-text">{review.text}</p>
                  
                  <div className="review-date">
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {formatDate(review.createdAt)}
                  </div>
                </div>
              ))
            ) : (
              <div className="no-reviews">
                <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <h4>Belum Ada Ulasan</h4>
                <p>Jadilah yang pertama memberikan ulasan untuk produk ini!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
