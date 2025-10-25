const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const movieApi = {
  // Search for movies by title
  searchMovies: async (query, page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error searching movies:', error);
      return { results: [] };
    }
  },

  // Get popular movies
  getPopular: async (page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      return { results: [] };
    }
  },

  // Get top rated movies
  getTopRated: async (page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&page=${page}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching top rated movies:', error);
      return { results: [] };
    }
  },

  // Get NOW PLAYING movies (Latest in theaters)
  getNowPlaying: async (page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&page=${page}&region=US`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching now playing movies:', error);
      return { results: [] };
    }
  },

  // Get UPCOMING movies (Coming soon)
  getUpcoming: async (page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&page=${page}&region=US`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching upcoming movies:', error);
      return { results: [] };
    }
  },

  // Get movie details by ID
  getMovieDetails: async (id) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching movie details:', error);
      return null;
    }
  },

  // Get all movie genres
  getGenres: async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
      );
      const data = await response.json();
      return data.genres || [];
    } catch (error) {
      console.error('Error fetching genres:', error);
      return [];
    }
  },

  // Get movies by genre
  getByGenre: async (genreId, page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=${page}&sort_by=popularity.desc`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching movies by genre:', error);
      return { results: [] };
    }
  },

  // Helper function to get poster image URL
  getPosterUrl: (posterPath, size = 'w500') => {
    if (!posterPath) return 'https://via.placeholder.com/500x750?text=No+Image';
    return `${IMAGE_BASE_URL}/${size}${posterPath}`;
  },

  // Helper function to get backdrop image URL
  getBackdropUrl: (backdropPath, size = 'original') => {
    if (!backdropPath) return 'https://via.placeholder.com/1280x720?text=No+Image';
    return `${IMAGE_BASE_URL}/${size}${backdropPath}`;
  }
};