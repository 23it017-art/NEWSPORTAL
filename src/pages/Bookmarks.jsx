import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getArticles, getBookmarks, toggleBookmark, getUsers } from '../data/database'
import '../styles/Bookmarks.css'

function Bookmarks() {
  const navigate = useNavigate()
  const [bookmarkedArticles, setBookmarkedArticles] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [userId, setUserId] = useState(null)

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    const storedUserId = localStorage.getItem('userId')
    
    if (!isLoggedIn || !storedUserId) {
      navigate('/login')
      return
    }

    const userIdNum = parseInt(storedUserId)
    
    // Check if user is blocked
    const users = getUsers()
    const user = users.find(u => u.id === userIdNum)
    
    if (user && user.status === 'blocked') {
      // Clear login data and redirect
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('userId')
      localStorage.removeItem('userEmail')
      localStorage.removeItem('userName')
      localStorage.removeItem('userType')
      alert('Your account has been blocked by admin. You cannot access this page.')
      navigate('/login')
      return
    }

    setUserId(userIdNum)
    
    // Load bookmarked articles from database
    const bookmarkIds = getBookmarks(userIdNum)
    const allArticles = getArticles()
    const bookmarked = allArticles.filter(article => bookmarkIds.includes(article.id))
    setBookmarkedArticles(bookmarked)
    setIsLoading(false)
  }, [navigate])

  const handleRemoveBookmark = (articleId) => {
    if (userId) {
      toggleBookmark(articleId, userId)
      setBookmarkedArticles(bookmarkedArticles.filter(article => article.id !== articleId))
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (isLoading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="bookmarks-container">
      <div className="bookmarks-header">
        <h1>🔖 My Bookmarks</h1>
        <p>Articles you've saved for later</p>
      </div>

      <div className="bookmarks-content">
        {bookmarkedArticles.length > 0 ? (
          <div className="bookmarks-list">
            {bookmarkedArticles.map(article => (
              <div key={article.id} className="bookmark-item">
                <div className="bookmark-image">
                  <img src={article.image} alt={article.title} />
                </div>

                <div className="bookmark-info">
                  <div className="bookmark-category">{article.category}</div>
                  <h3 className="bookmark-title">{article.title}</h3>
                  <p className="bookmark-description">{article.description}</p>

                  <div className="bookmark-meta">
                    <span>✍️ {article.author}</span>
                    <span>📅 {formatDate(article.publishDate)}</span>
                    <span>👁️ {article.viewCount} views</span>
                  </div>

                  <div className="bookmark-actions">
                    <Link to={`/article/${article.id}`} className="read-btn">
                      Read Article →
                    </Link>
                    <button 
                      className="remove-btn"
                      onClick={() => handleRemoveBookmark(article.id)}
                    >
                      ✕ Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-bookmarks">
            <div className="empty-icon">🔖</div>
            <h3>No Bookmarks Yet</h3>
            <p>You haven't bookmarked any articles yet. Start exploring and save articles for later!</p>
            <Link to="/" className="explore-btn">
              Explore News
            </Link>
          </div>
        )}
      </div>

      <div className="bookmarks-footer">
        <Link to="/profile" className="back-to-profile">
          ← Back to Profile
        </Link>
      </div>
    </div>
  )
}

export default Bookmarks
