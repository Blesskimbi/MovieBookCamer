// Save favorites to browser's localStorage
export const saveFavorites = (favorites) => {
  localStorage.setItem('favorites', JSON.stringify(favorites));
};

// Get favorites from localStorage
export const getFavorites = () => {
  const favorites = localStorage.getItem('favorites');
  return favorites ? JSON.parse(favorites) : { movies: [], books: [] };
};

// Add an item to favorites
export const addToFavorites = (item, type) => {
  const favorites = getFavorites();
  const itemWithType = { ...item, type, addedAt: Date.now() };
  
  if (type === 'movie') {
    // Check if already exists
    const exists = favorites.movies.some(movie => movie.id === item.id);
    if (!exists) {
      favorites.movies.push(itemWithType);
    }
  } else if (type === 'book') {
    const exists = favorites.books.some(book => book.id === item.id);
    if (!exists) {
      favorites.books.push(itemWithType);
    }
  }
  
  saveFavorites(favorites);
  return favorites;
};

// Remove an item from favorites
export const removeFromFavorites = (id, type) => {
  const favorites = getFavorites();
  
  if (type === 'movie') {
    favorites.movies = favorites.movies.filter(movie => movie.id !== id);
  } else if (type === 'book') {
    favorites.books = favorites.books.filter(book => book.id !== id);
  }
  
  saveFavorites(favorites);
  return favorites;
};

// Check if an item is in favorites
export const isFavorite = (id, type) => {
  const favorites = getFavorites();
  
  if (type === 'movie') {
    return favorites.movies.some(movie => movie.id === id);
  } else if (type === 'book') {
    return favorites.books.some(book => book.id === id);
  }
  
  return false;
};

// Get count of favorites
export const getFavoritesCount = () => {
  const favorites = getFavorites();
  return {
    movies: favorites.movies.length,
    books: favorites.books.length,
    total: favorites.movies.length + favorites.books.length
  };
};