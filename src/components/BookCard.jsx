import { useState, useEffect } from 'react';
import { bookApi } from '../services/bookApi';
import { addToFavorites, removeFromFavorites, isFavorite } from '../utils/localStorage';
import './BookCard.css';

function BookCard({ book, onFavoriteChange }) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setIsFav(isFavorite(book.id, 'book'));
  }, [book.id]);

  const handleFavoriteClick = () => {
    if (isFav) {
      removeFromFavorites(book.id, 'book');
      setIsFav(false);
    } else {
      addToFavorites(book, 'book');
      setIsFav(true);
    }
    if (onFavoriteChange) {
      onFavoriteChange();
    }
  };

  const coverUrl = bookApi.getCoverUrl(book);
  const title = book.volumeInfo?.title || 'Unknown Title';
  const authors = book.volumeInfo?.authors?.join(', ') || 'Unknown Author';
  const year = book.volumeInfo?.publishedDate?.substring(0, 4) || 'N/A';
  const rating = book.volumeInfo?.averageRating || null;
  const description = book.volumeInfo?.description || '';

  return (
    <div className="book-card">
      <div className="card-image">
        <img src={coverUrl} alt={title} />
        <button 
          className={`favorite-btn ${isFav ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          title={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-author">{authors}</p>
        <div className="card-info">
          <span className="card-year">{year}</span>
          {rating && <span className="card-rating">⭐ {rating}</span>}
        </div>
        {description && (
          <p className="card-overview">
            {description.length > 120 
              ? `${description.substring(0, 120)}...` 
              : description}
          </p>
        )}
      </div>
    </div>
  );
}

export default BookCard;