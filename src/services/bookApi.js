const BASE_URL = 'https://www.googleapis.com/books/v1';

export const bookApi = {
  // Search for books by title, author, or keyword
  searchBooks: async (query) => {
    try {
      const response = await fetch(
        `${BASE_URL}/volumes?q=${encodeURIComponent(query)}&maxResults=20`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error searching books:', error);
      return { items: [] };
    }
  },

  // Get books by category/subject
  getByCategory: async (category) => {
    try {
      const response = await fetch(
        `${BASE_URL}/volumes?q=subject:${encodeURIComponent(category)}&maxResults=20&orderBy=relevance`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching books by category:', error);
      return { items: [] };
    }
  },

  // Get book details by ID
  getBookDetails: async (id) => {
    try {
      const response = await fetch(
        `${BASE_URL}/volumes/${id}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching book details:', error);
      return null;
    }
  },

  // Get popular/featured books (using a popular search term)
  getPopular: async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/volumes?q=bestseller&maxResults=20&orderBy=relevance`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching popular books:', error);
      return { items: [] };
    }
  },

  // Helper function to get book cover image URL
  getCoverUrl: (book) => {
    if (book?.volumeInfo?.imageLinks?.thumbnail) {
      // Replace http with https and get larger image
      return book.volumeInfo.imageLinks.thumbnail.replace('http://', 'https://').replace('&zoom=1', '&zoom=2');
    }
    return 'https://via.placeholder.com/128x193?text=No+Cover';
  }
};