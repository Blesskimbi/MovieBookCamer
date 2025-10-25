import { useState, useEffect } from 'react';
import { movieApi } from '../services/movieApi';
import { addToFavorites, removeFromFavorites, isFavorite } from '../utils/localStorage';
import './MovieCard.css';

function MovieCard({ movie, onFavoriteChange }) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setIsFav(isFavorite(movie.id, 'movie'));
  }, [movie.id]);

  const handleFavoriteClick = () => {
    if (isFav) {
      removeFromFavorites(movie.id, 'movie');
      setIsFav(false);
    } else {
      addToFavorites(movie, 'movie');
      setIsFav(true);
    }
    if (onFavoriteChange) {
      onFavoriteChange();
    }
  };

  const posterUrl = movieApi.getPosterUrl(movie.poster_path);
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  return (
    <div className="movie-card">
      <div className="card-image">
        <img src={posterUrl} alt={movie.title} />
        <button 
          className={`favorite-btn ${isFav ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          title={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="card-content">
        <h3 className="card-title">{movie.title}</h3>
        <div className="card-info">
          <span className="card-year">{year}</span>
          <span className="card-rating">⭐ {rating}</span>
        </div>
        {movie.overview && (
          <p className="card-overview">
            {movie.overview.length > 120 
              ? `${movie.overview.substring(0, 120)}...` 
              : movie.overview}
          </p>
        )}
      </div>
    </div>
  );
}

export default MovieCard;