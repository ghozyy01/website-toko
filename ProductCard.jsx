import React from 'react';
import { Link } from 'react-router-dom';
import { formatRupiah } from '../utils/data';
import { getProductImage } from '../utils/productImages';
import { getAverageRating, getReviewCount } from '../utils/reviews';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const stock = product.stock !== undefined ? product.stock : 0;
  const localImage = getProductImage(product);
  const reviewCount = getReviewCount(product.id);
  const avgRating = getAverageRating(product.id);
  const displayRating = reviewCount > 0 ? avgRating : '0';

  return (
    <div className="product-card">
      <div className="product-img-wrapper">
        <img 
          src={localImage || product.image} 
          onError={(e) => {
            if (e.target.src !== product.image) {
              e.target.src = product.image;
            }
          }}
          alt={product.name} 
          className="product-img" 
        />
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-title">{product.name}</h3>
        <div className="product-rating">
          ★ {displayRating} ({reviewCount} ulasan)
        </div>
        <div className="product-price">{formatRupiah(product.price)}</div>
        <div className="product-stock">
          Sisa Stok: <span style={{ fontWeight: 600, color: stock > 0 ? 'var(--dark-green)' : 'var(--danger)' }}>
            {stock}
          </span>
        </div>
        <Link 
          to={`/detail/${product.id}`} 
          className={`btn ${stock === 0 ? 'btn-outline' : 'btn-primary'}`}
          style={{ width: '100%', marginTop: '12px', ...(stock === 0 ? { borderColor: 'var(--danger)', color: 'var(--danger)' } : {}) }}
        >
          {stock === 0 ? 'Stok Habis — Lihat Detail' : 'Lihat Detail'}
        </Link>
      </div>
    </div>
  );
}
