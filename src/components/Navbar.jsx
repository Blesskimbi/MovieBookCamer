import { Link, useLocation } from 'react-router-dom';
import { getFavoritesCount } from '../utils/localStorage';
import { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  const [favCount, setFavCount] = useState(0);

  // Update favorites count when location changes
  useEffect(() => {
    const count = getFavoritesCount();
    setFavCount(count.total);
  }, [location]);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon"></span>
          <span className="logo-text">MovieBookCamer</span>
        </Link>

        <ul className="navbar-menu">
          <li>
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/movies" 
              className={location.pathname === '/movies' ? 'active' : ''}
            >
              Movies
            </Link>
          </li>
          <li>
            <Link 
              to="/books" 
              className={location.pathname === '/books' ? 'active' : ''}
            >
              Books
            </Link>
          </li>
          <li>
            <Link 
              to="/favorites" 
              className={location.pathname === '/favorites' ? 'active' : ''}
            >
              Favorites
              {favCount > 0 && <span className="fav-badge">{favCount}</span>}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;