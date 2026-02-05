import { useState, useEffect } from 'react'
import { getArticles } from '../data/database'
import NewsCard from '../components/NewsCard'
import '../styles/Home.css'

function Home() {
  const [articles, setArticles] = useState([])
  const [filteredArticles, setFilteredArticles] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = ['All', 'Technology', 'Sports', 'Breaking News']

  // Load articles from database
  const loadArticles = () => {
    const dbArticles = getArticles()
    // Sort articles by date (latest first)
    const sorted = [...dbArticles].sort((a, b) => 
      new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
    )
    setArticles(sorted)
  }

  useEffect(() => {
    loadArticles()
  }, [])

  useEffect(() => {
    filterArticles()
  }, [selectedCategory, searchQuery, articles])

  const filterArticles = () => {
    let filtered = articles

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(article => article.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredArticles(filtered)
  }

  return (
    <div className="home-container">
      {/* Search Bar */}
      <div className="search-section">
        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search news by title or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="category-section">
        <h3>Filter by Category</h3>
        <div className="category-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="home-content">
        {filteredArticles.length > 0 ? (
          <div className="news-grid">
            {filteredArticles.map(article => (
              <NewsCard
                key={article.id}
                id={article.id}
                image={article.image}
                category={article.category}
                title={article.title}
                description={article.description}
                source={article.source}
                publishDate={article.publishDate}
                viewCount={article.viewCount}
              />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>📰 No articles found matching your criteria.</p>
            <p>Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>

      {/* Results Counter */}
      <div className="results-info">
        {filteredArticles.length > 0 && (
          <p>Showing <strong>{filteredArticles.length}</strong> of <strong>{articles.length}</strong> articles</p>
        )}
      </div>
    </div>
  )
}

export default Home
