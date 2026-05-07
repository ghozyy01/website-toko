import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [particles, setParticles] = useState([]);
  const navigate = useNavigate();
  const { login } = useAuth();

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 2,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Username dan password harus diisi!');
      return;
    }

    setIsLoading(true);
    
    // Simulate loading for better UX feel
    await new Promise(resolve => setTimeout(resolve, 800));

    if (login(username, password)) {
      navigate(username === 'admin' ? '/admin' : '/');
    } else {
      setError('Gagal login. Silahkan coba lagi.');
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Animated Background */}
      <div className="login-bg-shapes">
        {particles.map(p => (
          <div
            key={p.id}
            className="login-particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
        <div className="login-shape login-shape-1" />
        <div className="login-shape login-shape-2" />
        <div className="login-shape login-shape-3" />
      </div>

      <div className="login-wrapper">
        {/* Left Panel - Branding */}
        <div className="login-branding">
          <div className="login-branding-content">
            <div className="login-logo-icon">🌾</div>
            <h1 className="login-brand-title">
              Berkat<span>Teknik</span>
            </h1>
            <p className="login-brand-subtitle">
              Platform E-Commerce Mesin Pertanian Terlengkap di Indonesia
            </p>
            <div className="login-brand-features">
              <div className="login-brand-feature">
                <div className="login-feature-check">✓</div>
                <span>50+ Produk Mesin Pertanian</span>
              </div>
              <div className="login-brand-feature">
                <div className="login-feature-check">✓</div>
                <span>Garansi Resmi & Berkualitas</span>
              </div>
              <div className="login-brand-feature">
                <div className="login-feature-check">✓</div>
                <span>Pengiriman ke Seluruh Indonesia</span>
              </div>
              <div className="login-brand-feature">
                <div className="login-feature-check">✓</div>
                <span>Dukungan Teknis 24/7</span>
              </div>
            </div>
          </div>
          <div className="login-branding-footer">
            © 2026 BerkatTeknik. All rights reserved.
          </div>
        </div>

        {/* Right Panel - Form */}
        <div className="login-form-panel">
          <div className="login-form-container">
            {/* Mobile Logo */}
            <div className="login-mobile-logo">
              <span className="login-mobile-emoji">🌾</span>
              <h2>Berkat<span>Teknik</span></h2>
            </div>

            <div className="login-welcome">
              <h2>Selamat Datang! 👋</h2>
              <p>Masuk ke akun Anda untuk melanjutkan</p>
            </div>

            {/* Tab Switcher */}
            <div className="login-tabs">
              <button
                className={`login-tab ${activeTab === 'login' ? 'active' : ''}`}
                onClick={() => setActiveTab('login')}
              >
                Masuk
              </button>
              <button
                className={`login-tab ${activeTab === 'guest' ? 'active' : ''}`}
                onClick={() => { setActiveTab('guest'); navigate('/'); }}
              >
                Lihat Katalog
              </button>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="login-input-group">
                <label htmlFor="login-username">
                  <span className="login-label-icon">👤</span>
                  Username
                </label>
                <div className="login-input-wrapper">
                  <input
                    id="login-username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Masukkan username"
                    autoComplete="username"
                    className={error ? 'input-error' : ''}
                  />
                </div>
              </div>

              <div className="login-input-group">
                <label htmlFor="login-password">
                  <span className="login-label-icon">🔒</span>
                  Password
                </label>
                <div className="login-input-wrapper">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password"
                    autoComplete="current-password"
                    className={error ? 'input-error' : ''}
                  />
                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {error && (
                <div className="login-error">
                  <span className="login-error-icon">⚠️</span>
                  {error}
                </div>
              )}

              <button
                type="submit"
                className={`login-submit-btn ${isLoading ? 'loading' : ''}`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="login-spinner-wrapper">
                    <div className="login-spinner" />
                    <span>Memproses...</span>
                  </div>
                ) : (
                  <>
                    Masuk ke Akun
                    <span className="login-btn-arrow">→</span>
                  </>
                )}
              </button>
            </form>

            {/* Demo Account Info */}
            <div className="login-demo-info">
              <div className="login-demo-header">
                <span className="login-demo-icon">💡</span>
                <strong>Demo Accounts</strong>
              </div>
              <div className="login-demo-accounts">
                <div className="login-demo-account">
                  <span className="login-demo-role admin">Admin</span>
                  <code>admin / admin</code>
                </div>
                <div className="login-demo-account">
                  <span className="login-demo-role user">User</span>
                  <code>user / user</code>
                </div>
              </div>
            </div>

            {/* Guest Link */}
            <div className="login-guest-link">
              <span>Atau</span>
              <Link to="/">jelajahi tanpa login →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
