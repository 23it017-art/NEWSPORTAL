import { useState, useEffect } from 'react'
import { getComments, deleteComment, approveComment, rejectComment, getArticles } from '../../data/database'
import '../../styles/CommentManagement.css'

function CommentManagement() {
  const [comments, setComments] = useState([])
  const [articles, setArticles] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  useEffect(() => {
    loadData()
    // Poll for updates every 2 seconds
    const interval = setInterval(loadData, 2000)
    return () => clearInterval(interval)
  }, [])

  const loadData = () => {
    setComments(getComments())
    setArticles(getArticles())
  }

  const filteredComments = comments.filter(comment => {
    const matchesSearch = comment.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (comment.userName && comment.userName.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesStatus = filterStatus === 'All' || comment.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleDeleteComment = (id) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      deleteComment(id)
      loadData()
    }
  }

  const handleApproveComment = (id) => {
    approveComment(id)
    loadData()
  }

  const handleRejectComment = (id) => {
    rejectComment(id)
    loadData()
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getArticleTitle = (articleId) => {
    const article = articles.find(a => a.id === articleId)
    return article ? article.title : 'Deleted Article'
  }

  return (
    <div className="comment-management">
      <div className="cm-header">
        <h1>💬 Comment Management</h1>
        <p>Moderate and manage user comments</p>
      </div>

      <div className="cm-filters">
        <input
          type="text"
          placeholder="Search comments or user..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select 
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Comments</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
        </select>
      </div>

      <div className="comments-table-container">
        {filteredComments.length > 0 ? (
          <table className="comments-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Article</th>
                <th>Comment</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredComments.map(comment => (
                <tr key={comment.id} className={`status-${comment.status}`}>
                  <td className="user-col">{comment.userName || 'Unknown User'}</td>
                  <td className="article-col" title={getArticleTitle(comment.articleId)}>
                    {getArticleTitle(comment.articleId).substring(0, 40)}...
                  </td>
                  <td className="comment-col">{comment.text.substring(0, 60)}...</td>
                  <td>
                    <span className={`status-badge ${comment.status}`}>
                      {comment.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                    </span>
                  </td>
                  <td>{formatDate(comment.date)}</td>
                  <td className="actions">
                    <button 
                      className={`btn-approve ${comment.status}`}
                      onClick={() => comment.status === 'approved' ? handleRejectComment(comment.id) : handleApproveComment(comment.id)}
                    >
                      {comment.status === 'approved' ? '❌ Reject' : '✔️ Approve'}
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDeleteComment(comment.id)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="no-comments">
            <p>💭 No comments found</p>
          </div>
        )}
      </div>

      <div className="cm-stats">
        <div className="stat">
          <span className="label">Total Comments:</span>
          <span className="value">{comments.length}</span>
        </div>
        <div className="stat">
          <span className="label">Pending:</span>
          <span className="value">{comments.filter(c => c.status === 'pending').length}</span>
        </div>
        <div className="stat">
          <span className="label">Approved:</span>
          <span className="value">{comments.filter(c => c.status === 'approved').length}</span>
        </div>
      </div>
    </div>
  )
}

export default CommentManagement
