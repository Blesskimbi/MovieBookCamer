import { useState, useEffect } from 'react';
import { bookApi } from '../services/bookApi';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import './Books.css';

function Books() {
  const [books, setBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchMode, setSearchMode] = useState(false);

  // Popular book categories
  const categories = [
    'Fiction',
    'Science Fiction',
    'Fantasy',
    'Mystery',
    'Romance',
    'Thriller',
    'Biography',
    'History',
    'Self-Help',
    'Business',
    'Science',
    'Technology',
    'Poetry',
    'Horror',
    'Adventure'
  ];

  // Fetch books on component mount
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        let data;
        
        if (selectedCategory) {
          data = await bookApi.getByCategory(selectedCategory);
        } else {
          data = await bookApi.getPopular();
        }
        
        setBooks(data.items || []);
      } catch (error) {
        console.error('Error fetching books:', error);
      } finally {
        setLoading(false);
      }
    };

    if (!searchMode) {
      fetchBooks();
    }
  }, [selectedCategory, searchMode]);

  // Handle search
  const handleSearch = async (query) => {
    try {
      setLoading(true);
      setSearchMode(true);
      setSelectedCategory(null);
      
      const data = await bookApi.searchBooks(query);
      setBooks(data.items || []);
    } catch (error) {
      console.error('Error searching books:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle category selection
  const handleCategoryClick = (category) => {
    setSearchMode(false);
    setSelectedCategory(category === selectedCategory ? null : category);
  };

  // Clear filters
  const handleClearFilters = () => {
    setSearchMode(false);
    setSelectedCategory(null);
  };

  return (
    <div className="books-page">
      <div className="page-header">
        <h1 className="page-title">Books</h1>
        <p className="page-subtitle">Explore thousands of books across all genres</p>
      </div>

      {/* Search Bar */}
      <SearchBar 
        onSearch={handleSearch} 
        placeholder="Search for books, authors..."
      />

      {/* Category Filter */}
      <div className="category-filter">
        <h3 className="filter-title">Browse by Category:</h3>
        <div className="category-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          ))}
        </div>
        {(searchMode || selectedCategory) && (
          <button className="clear-btn" onClick={handleClearFilters}>
            Clear Filters
          </button>
        )}
      </div>

      {/* Books Grid */}
      {loading ? (
        <div className="loading">Loading books...</div>
      ) : books.length > 0 ? (
        <div className="books-grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No books found. Try a different search or category.</p>
        </div>
      )}
    </div>
  );
}

export default Books;