import { Link } from 'react-router-dom'
import '../styles/NewsCard.css'

function NewsCard({ id, image, category, title, description, source, publishDate, viewCount }) {
  const formatTime = (date) => {
    const now = new Date()
    const articleDate = new Date(date)
    const diffInHours = Math.floor((now - articleDate) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`
    
    return articleDate.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const isBreakingnews = category === 'Breaking News'

  return (
    <Link to={`/article/${id}`} className="news-card-link">
      <article className="news-card">
        <div className="card-image-wrapper">
          <img 
            src={image} 
            alt={title}
            className="card-image"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1495462319029-2d0b5da269e0?w=500&h=300&fit=crop'
            }}
          />
          <div className={`category-badge ${isBreakingnews ? 'breaking' : ''}`}>
            {category}
          </div>
        </div>

        <div className="card-content">
          <div className="card-meta-top">
            <span className="source">{source}</span>
            <span className="time">{formatTime(publishDate)}</span>
          </div>

          <h3 className="card-title">{title}</h3>

          <p className="card-description">
            {description}
          </p>

          <div className="card-meta-bottom">
            <span className="view-count">👁️ {viewCount} views</span>
            <span className="read-more">Read More →</span>
          </div>
        </div>
      </article>
    </Link>
  )
}

export default NewsCard
