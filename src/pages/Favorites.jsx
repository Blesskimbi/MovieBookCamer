import { useState, useEffect } from 'react';
import { getFavorites } from '../utils/localStorage';
import MovieCard from '../components/MovieCard';
import BookCard from '../components/BookCard';
import './Favorites.css';

function Favorites() {
  const [favorites, setFavorites] = useState({ movies: [], books: [] });
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'movies', 'books'

  // Load favorites from localStorage
  const loadFavorites = () => {
    const favs = getFavorites();
    setFavorites(favs);
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  // Handle when a favorite is removed
  const handleFavoriteChange = () => {
    loadFavorites();
  };

  // Calculate totals
  const totalMovies = favorites.movies.length;
  const totalBooks = favorites.books.length;
  const totalFavorites = totalMovies + totalBooks;

  // Filter based on active tab
  const getDisplayedItems = () => {
    switch (activeTab) {
      case 'movies':
        return { movies: favorites.movies, books: [] };
      case 'books':
        return { movies: [], books: favorites.books };
      default:
        return favorites;
    }
  };

  const displayedItems = getDisplayedItems();

  return (
    <div className="favorites-page">
      <div className="page-header">
        <h1 className="page-title">My Favorites</h1>
        <p className="page-subtitle">
          {totalFavorites === 0 
            ? "You haven't added any favorites yet"
            : `${totalFavorites} favorite${totalFavorites !== 1 ? 's' : ''} saved`
          }
        </p>
      </div>

      {totalFavorites > 0 && (
        <>
          {/* Tab Filter */}
          <div className="tab-filter">
            <button
              className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All ({totalFavorites})
            </button>
            <button
              className={`tab-btn ${activeTab === 'movies' ? 'active' : ''}`}
              onClick={() => setActiveTab('movies')}
            >
              Movies ({totalMovies})
            </button>
            <button
              className={`tab-btn ${activeTab === 'books' ? 'active' : ''}`}
              onClick={() => setActiveTab('books')}
            >
              Books ({totalBooks})
            </button>
          </div>

          {/* Movies Section */}
          {displayedItems.movies.length > 0 && (
            <section className="favorites-section">
              <h2 className="section-title">Movies</h2>
              <div className="favorites-grid">
                {displayedItems.movies.map((movie) => (
                  <MovieCard 
                    key={movie.id} 
                    movie={movie} 
                    onFavoriteChange={handleFavoriteChange}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Books Section */}
          {displayedItems.books.length > 0 && (
            <section className="favorites-section">
              <h2 className="section-title">Books</h2>
              <div className="favorites-grid">
                {displayedItems.books.map((book) => (
                  <BookCard 
                    key={book.id} 
                    book={book} 
                    onFavoriteChange={handleFavoriteChange}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* Empty State */}
      {totalFavorites === 0 && (
        <div className="empty-state">
          <div className="empty-icon"></div>
          <h2>No favorites yet</h2>
          <p>Start exploring and click the heart icon to save your favorites!</p>
          <div className="empty-actions">
            <a href="/movies" className="empty-btn">Browse Movies</a>
            <a href="/books" className="empty-btn">Browse Books</a>
          </div>
        </div>
      )}
    </div>
  );
}

export default Favorites;