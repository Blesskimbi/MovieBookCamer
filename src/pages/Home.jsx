import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { movieApi } from '../services/movieApi';
import { bookApi } from '../services/bookApi';
import MovieCard from '../components/MovieCard';
import BookCard from '../components/BookCard';
import './Home.css';

function Home() {
  const [popularMovies, setPopularMovies] = useState([]);
  const [popularBooks, setPopularBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch popular movies
        const moviesData = await movieApi.getPopular();
        setPopularMovies(moviesData.results?.slice(0, 6) || []);
        
        // Fetch popular books
        const booksData = await bookApi.getPopular();
        setPopularBooks(booksData.items?.slice(0, 6) || []);
        
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover Your Next
            <span className="gradient-text"> Favorite</span>
          </h1>
          <p className="hero-subtitle">
            Explore thousands of movies and books. Find what you love, save your favorites.
          </p>
          <div className="hero-buttons">
            <Link to="/movies" className="hero-btn primary">
              Browse Movies
            </Link>
            <Link to="/books" className="hero-btn secondary">
              Browse Books
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Movies Section */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Popular Movies</h2>
          <Link to="/movies" className="see-all">
            See All →
          </Link>
        </div>
        
        {loading ? (
          <div className="loading">Loading movies...</div>
        ) : (
          <div className="cards-grid">
            {popularMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>

      {/* Popular Books Section */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Popular Books</h2>
          <Link to="/books" className="see-all">
            See All →
          </Link>
        </div>
        
        {loading ? (
          <div className="loading">Loading books...</div>
        ) : (
          <div className="cards-grid">
            {popularBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature">
          <div className="feature-icon"></div>
          <h3>Search</h3>
          <p>Find any movie or book instantly</p>
        </div>
        <div className="feature">
          <div className="feature-icon"></div>
          <h3>Save Favorites</h3>
          <p>Keep track of what you love</p>
        </div>
        <div className="feature">
          <div className="feature-icon"></div>
          <h3>Browse Genres</h3>
          <p>Discover by category</p>
        </div>
      </section>
    </div>
  );
}

export default Home;