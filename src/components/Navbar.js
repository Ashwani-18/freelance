import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../App.css';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="logo" onClick={closeMenu}>
            <h2>Crexbet99</h2>
          </Link>
          <button
            type="button"
            className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            <span className="menu-line"></span>
            <span className="menu-line"></span>
            <span className="menu-line"></span>
          </button>
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li>
              <Link 
                to="/" 
                className={`nav-link ${isActive('/') ? 'active' : ''}`} 
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/customer-care" 
                className={`nav-link ${isActive('/customer-care') ? 'active' : ''}`} 
                onClick={closeMenu}
              >
                Customer Care
              </Link>
            </li>
            <li>
              <Link 
                to="/get-id" 
                className={`nav-link ${isActive('/get-id') ? 'active' : ''}`} 
                onClick={closeMenu}
              >
                Get ID
              </Link>
            </li>
            <li>
              <Link 
                to="/ipl" 
                className={`nav-link ${isActive('/ipl') ? 'active' : ''}`} 
                onClick={closeMenu}
              >
                IPL Online ID
              </Link>
            </li>
            <li className="nav-menu-cta">
              <Link to="/get-id" className="cta-button nav-cta" onClick={closeMenu}>
                Get New ID
              </Link>
            </li>
          </ul>
          <Link to="/get-id" className="cta-button desktop-cta">Get New ID</Link>
        </div>
      </nav>
      <div
        className={`mobile-nav-overlay ${isMenuOpen ? 'active' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      ></div>
    </>
  );
}

export default Navbar;










