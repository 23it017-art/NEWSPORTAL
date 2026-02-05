import { useState, useEffect } from 'react'
import { getAdminStatsData } from '../data/database'
import '../styles/AdminStats.css'

function AdminStats() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    loadStats()
    const interval = setInterval(loadStats, 2000)
    return () => clearInterval(interval)
  }, [])

  const loadStats = () => {
    const data = getAdminStatsData()
    setStats(data)
  }

  if (!stats) {
    return <div className="loading">Loading statistics...</div>
  }

  return (
    <div className="admin-stats">
      <div className="stats-header">
        <h1>📊 Dashboard</h1>
        <p>Real-time system statistics and analytics</p>
      </div>

      {stats.mostViewedArticle && (
        <div className="featured-article">
          <h3>🔥 Most Viewed Article</h3>
          <h2>{stats.mostViewedArticle.title}</h2>
          <p>{stats.mostViewedArticle.description}</p>
          <div className="featured-stats">
            <div className="featured-stat">
              <div className="featured-stat-value">{stats.mostViewedArticle.viewCount}</div>
              <div className="featured-stat-label">Views</div>
            </div>
          </div>
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">📰</div>
          <div className="stat-label">Total Articles</div>
          <p className="stat-value">{stats.totalArticles}</p>
          <div className="stat-change">Available for readers</div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">👥</div>
          <div className="stat-label">Active Users</div>
          <p className="stat-value">{stats.activeUsers}</p>
          <div className="stat-change">Out of {stats.totalUsers} registered</div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">💬</div>
          <div className="stat-label">Total Comments</div>
          <p className="stat-value">{stats.totalComments}</p>
          <div className="stat-change">{stats.approvedComments} approved</div>
        </div>

        <div className="stat-card danger">
          <div className="stat-icon">🔴</div>
          <div className="stat-label">Blocked Users</div>
          <p className="stat-value">{stats.blockedUsers}</p>
          <div className="stat-change">Restricted access</div>
        </div>

        <div className="stat-card primary">
          <div className="stat-icon">👁️</div>
          <div className="stat-label">Total Views</div>
          <p className="stat-value">{stats.totalViews}</p>
          <div className="stat-change">Across all articles</div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">⏳</div>
          <div className="stat-label">Pending Comments</div>
          <p className="stat-value">{stats.pendingComments}</p>
          <div className="stat-change">Awaiting moderation</div>
        </div>
      </div>

      <div className="quick-actions">
        <h3 className="quick-actions-title">⚡ Quick Actions</h3>
        <div className="actions-grid">
          <button className="action-button secondary">
            <div className="action-icon">📝</div>
            <div className="action-label">Create Article</div>
          </button>
          <button className="action-button secondary">
            <div className="action-icon">👤</div>
            <div className="action-label">View Users</div>
          </button>
          <button className="action-button secondary">
            <div className="action-icon">💬</div>
            <div className="action-label">Moderate Comments</div>
          </button>
          <button className="action-button secondary">
            <div className="action-icon">🚫</div>
            <div className="action-label">Blocked Users</div>
          </button>
          <button className="action-button secondary">
            <div className="action-icon">📊</div>
            <div className="action-label">View Analytics</div>
          </button>
          <button className="action-button danger">
            <div className="action-icon">🔒</div>
            <div className="action-label">Security Log</div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default AdminStats
