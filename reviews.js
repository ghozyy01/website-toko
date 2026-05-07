// Reviews utility - manages product reviews in localStorage

const REVIEWS_KEY = 'productReviews';

export const loadReviews = () => {
  const saved = localStorage.getItem(REVIEWS_KEY);
  return saved ? JSON.parse(saved) : [];
};

export const saveReviews = (reviews) => {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
};

export const getReviewsByProductId = (productId) => {
  const allReviews = loadReviews();
  return allReviews.filter(r => r.productId === productId);
};

export const addReview = (review) => {
  const allReviews = loadReviews();
  const newReview = {
    id: 'RVW-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
    ...review,
    createdAt: new Date().toISOString()
  };
  allReviews.push(newReview);
  saveReviews(allReviews);
  return newReview;
};

export const getAverageRating = (productId) => {
  const reviews = getReviewsByProductId(productId);
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return (sum / reviews.length).toFixed(1);
};

export const getReviewCount = (productId) => {
  return getReviewsByProductId(productId).length;
};
