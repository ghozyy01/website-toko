import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, isAuthenticated, isAdminUser } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    setDropdownOpen(false);
    logout();
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.charAt(0).toUpperCase();
  };

  const getAvatarColor = (name) => {
    if (!name) return '#6c757d';
    if (name === 'admin') return '#e67e22';
    const colors = ['#3498db', '#2ecc71', '#e74c3c', '#9b59b6', '#1abc9c', '#f39c12'];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container">
        <Link to="/" className="navbar-brand">
          <span className="navbar-brand-icon">🌾</span>
          Berkat<span className="navbar-brand-accent">Teknik</span>
        </Link>

        {/* Hamburger Menu */}
        <button
          className={`navbar-hamburger ${mobileMenuOpen ? 'active' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <ul className="navbar-nav">
            <li>
              <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
                <span className="nav-link-icon">🏠</span>
                Beranda
              </Link>
            </li>
            <li>
              <Link to="/products" className={`nav-link ${isActive('/products') ? 'active' : ''}`}>
                <span className="nav-link-icon">📦</span>
                Katalog Produk
              </Link>
            </li>
            {isAdminUser && (
              <li>
                <Link to="/admin" className={`nav-link nav-link-admin ${isActive('/admin') ? 'active' : ''}`}>
                  <span className="nav-link-icon">⚙️</span>
                  Admin Dashboard
                </Link>
              </li>
            )}
          </ul>

          <div className="navbar-actions">
            {isAuthenticated ? (
              <div className="navbar-user-menu" ref={dropdownRef}>
                <button
                  className="navbar-user-btn"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <div
                    className="navbar-avatar"
                    style={{ background: getAvatarColor(user?.username) }}
                  >
                    {getInitials(user?.username)}
                  </div>
                  <div className="navbar-user-info">
                    <span className="navbar-username">{user?.username}</span>
                    <span className="navbar-user-role">
                      {user?.role === 'admin' ? '👑 Admin' : '👤 Member'}
                    </span>
                  </div>
                  <span className={`navbar-chevron ${dropdownOpen ? 'open' : ''}`}>▾</span>
                </button>

                {/* Dropdown */}
                <div className={`navbar-dropdown ${dropdownOpen ? 'open' : ''}`}>
                  <div className="navbar-dropdown-header">
                    <div
                      className="navbar-dropdown-avatar"
                      style={{ background: getAvatarColor(user?.username) }}
                    >
                      {getInitials(user?.username)}
                    </div>
                    <div>
                      <strong>{user?.username}</strong>
                      <span className="navbar-dropdown-role">
                        {user?.role === 'admin' ? 'Administrator' : 'Member'}
                      </span>
                    </div>
                  </div>
                  <div className="navbar-dropdown-divider" />
                  <Link to="/" className="navbar-dropdown-item" onClick={() => setDropdownOpen(false)}>
                    <span>🏠</span> Beranda
                  </Link>
                  <Link to="/products" className="navbar-dropdown-item" onClick={() => setDropdownOpen(false)}>
                    <span>📦</span> Katalog Produk
                  </Link>
                  {isAdminUser && (
                    <Link to="/admin" className="navbar-dropdown-item" onClick={() => setDropdownOpen(false)}>
                      <span>⚙️</span> Admin Dashboard
                    </Link>
                  )}
                  <div className="navbar-dropdown-divider" />
                  <button className="navbar-dropdown-item navbar-dropdown-logout" onClick={handleLogout}>
                    <span>🚪</span> Keluar
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="navbar-login-btn">
                <span className="navbar-login-icon">🔐</span>
                Masuk
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
