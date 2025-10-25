import { useState, useEffect } from 'react';
import { movieApi } from '../services/movieApi';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/SearchBar';
import './Movies.css';

function Movies() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [activeTab, setActiveTab] = useState('now_playing');
  const [loading, setLoading] = useState(true);
  const [searchMode, setSearchMode] = useState(false);

  useEffect(() => {
    fetchGenres();
    fetchMovies();
  }, []);

  useEffect(() => {
    if (!searchMode) {
      fetchMovies();
    }
  }, [activeTab, selectedGenre]);

  const fetchGenres = async () => {
    const genresList = await movieApi.getGenres();
    setGenres(genresList);
  };

  const fetchMovies = async () => {
    setLoading(true);
    try {
      let data;
      if (selectedGenre !== 'all') {
        data = await movieApi.getByGenre(selectedGenre);
      } else if (activeTab === 'now_playing') {
        data = await movieApi.getNowPlaying();
      } else if (activeTab === 'upcoming') {
        data = await movieApi.getUpcoming();
      } else if (activeTab === 'popular') {
        data = await movieApi.getPopular();
      } else {
        data = await movieApi.getTopRated();
      }
      setMovies(data.results || []);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setLoading(true);
    setSearchMode(true);
    const data = await movieApi.searchMovies(query);
    setMovies(data.results || []);
    setLoading(false);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedGenre('all');
    setSearchMode(false);
  };

  const handleGenreChange = (genreId) => {
    setSelectedGenre(genreId);
    setSearchMode(false);
  };

  return (
    <div className="movies-page">
      <div className="page-header">
        <h1>Discover Movies</h1>
        <p>Explore thousands of amazing films</p>
      </div>

      <SearchBar 
        onSearch={handleSearch} 
        placeholder="Search for movies..."
      />

      <div className="filters">
        <div className="tabs">
          <button 
            className={activeTab === 'now_playing' ? 'active' : ''}
            onClick={() => handleTabChange('now_playing')}
          >
            🎥 Now Playing
          </button>
          <button 
            className={activeTab === 'upcoming' ? 'active' : ''}
            onClick={() => handleTabChange('upcoming')}
          >
            🔜 Coming Soon
          </button>
          <button 
            className={activeTab === 'popular' ? 'active' : ''}
            onClick={() => handleTabChange('popular')}
          >
            🔥 Popular
          </button>
          <button 
            className={activeTab === 'top_rated' ? 'active' : ''}
            onClick={() => handleTabChange('top_rated')}
          >
            ⭐ Top Rated
          </button>
        </div>

        <div className="genre-filter">
          <label>Filter by Genre:</label>
          <select 
            value={selectedGenre} 
            onChange={(e) => handleGenreChange(e.target.value)}
          >
            <option value="all">All Genres</option>
            {genres.map(genre => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading movies...</div>
      ) : movies.length === 0 ? (
        <div className="no-results">
          <h2>No movies found</h2>
          <p>Try a different search or filter</p>
        </div>
      ) : (
        <div className="movies-grid">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Movies;