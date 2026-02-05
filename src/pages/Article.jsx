import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getArticles, getArticleComments, addComment, toggleLike, toggleBookmark, isArticleLiked, isArticleBookmarked, getArticleLikeCount } from '../data/database'
import '../styles/Article.css'

function Article() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [relatedArticles, setRelatedArticles] = useState([])
  const [likes, setLikes] = useState(0)
  const [userLiked, setUserLiked] = useState(false)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('')
  const [userId, setUserId] = useState(null)
  const [bookmarked, setBookmarked] = useState(false)

  // Load data from database
  const loadData = () => {
    const articleId = parseInt(id)
    const articles = getArticles()
    const foundArticle = articles.find(art => art.id === articleId)
    
    if (foundArticle) {
      setArticle(foundArticle)
      
      // Get comments from database
      const articleComments = getArticleComments(articleId)
      setComments(articleComments)
      
      // Get like count
      const likeCount = getArticleLikeCount(articleId)
      setLikes(likeCount)
      
      // Get related articles (same category)
      const related = articles
        .filter(art => art.category === foundArticle.category && art.id !== articleId)
        .slice(0, 3)
      setRelatedArticles(related)
    }

    // Check login status
    const loggedIn = localStorage.getItem('isLoggedIn')
    const userEmail = localStorage.getItem('userEmail')
    const storedUserId = localStorage.getItem('userId')
    
    if (loggedIn && storedUserId) {
      setIsLoggedIn(true)
      setUserId(parseInt(storedUserId))
      setUserName(localStorage.getItem('userName') || userEmail.split('@')[0])
      
      // Check like status
      const liked = isArticleLiked(articleId, parseInt(storedUserId))
      setUserLiked(liked)
      
      // Check bookmark status
      const bookmarkedStatus = isArticleBookmarked(articleId, parseInt(storedUserId))
      setBookmarked(bookmarkedStatus)
    }
  }

  useEffect(() => {
    loadData()
    // Set up real-time polling for comments
    const interval = setInterval(loadData, 2000)
    return () => clearInterval(interval)
  }, [id])

  const handleLike = () => {
    if (!isLoggedIn) {
      alert('Please login to like articles')
      navigate('/login')
      return
    }

    toggleLike(parseInt(id), userId)
    const liked = isArticleLiked(parseInt(id), userId)
    setUserLiked(!userLiked)
    setLikes(userLiked ? likes - 1 : likes + 1)
  }

  const handleBookmark = () => {
    if (!isLoggedIn) {
      alert('Please login to bookmark articles')
      navigate('/login')
      return
    }

    toggleBookmark(parseInt(id), userId)
    setBookmarked(!bookmarked)
  }

  const handleAddComment = (e) => {
    e.preventDefault()
    if (!isLoggedIn) {
      alert('Please login to comment')
      navigate('/login')
      return
    }

    if (newComment.trim() === '') {
      alert('Please enter a comment')
      return
    }

    // Add comment to database
    addComment(parseInt(id), userId, newComment.trim(), userName)
    setNewComment('')
    
    // Reload comments
    const updatedComments = getArticleComments(parseInt(id))
    setComments(updatedComments)
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!article) {
    return (
      <div className="article-container">
        <p>Article not found</p>
        <Link to="/">Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="article-container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <article className="article-main">
        <div className="article-header">
          <span className="article-category">{article.category}</span>
          <h1 className="article-title">{article.title}</h1>
          <div className="article-meta">
            <span>✍️ {article.author}</span>
            <span>📅 {formatDate(article.publishDate)}</span>
            <span>👁️ {article.viewCount} views</span>
          </div>
        </div>

        <img src={article.image} alt={article.title} className="article-image" />

        <div className="article-actions">
          <button 
            className={`action-btn like-btn ${userLiked ? 'liked' : ''}`}
            onClick={handleLike}
          >
            {userLiked ? '❤️' : '🤍'} {likes} Likes
          </button>
          <button 
            className={`action-btn bookmark-btn ${bookmarked ? 'bookmarked' : ''}`}
            onClick={handleBookmark}
          >
            {bookmarked ? '🔖' : '📌'} {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
        </div>

        <div className="article-content">
          <p>{article.content}</p>
        </div>
      </article>

      {/* Comments Section */}
      <div className="comments-section">
        <h3>Comments ({comments.length})</h3>

        {isLoggedIn ? (
          <form onSubmit={handleAddComment} className="comment-form">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your thoughts..."
              rows="4"
            ></textarea>
            <button type="submit" className="submit-comment-btn">Post Comment</button>
          </form>
        ) : (
          <div className="login-prompt">
            <p>Please <Link to="/login">login</Link> to comment on this article</p>
          </div>
        )}

        <div className="comments-list">
          {comments.length > 0 ? (
            comments.map(comment => (
              <div key={comment.id} className="comment-item">
                <div className="comment-header">
                  <strong>{comment.user}</strong>
                  <span className="comment-date">{formatDate(comment.date)}</span>
                </div>
                <p className="comment-text">{comment.text}</p>
              </div>
            ))
          ) : (
            <p className="no-comments">No comments yet. Be the first to comment!</p>
          )}
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="related-section">
          <h3>Related Articles</h3>
          <div className="related-grid">
            {relatedArticles.map(relArticle => (
              <Link key={relArticle.id} to={`/article/${relArticle.id}`} className="related-card">
                <img src={relArticle.image} alt={relArticle.title} />
                <div className="related-content">
                  <h4>{relArticle.title}</h4>
                  <p>{relArticle.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Article
