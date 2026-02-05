import { useState, useEffect } from 'react'
import { getArticles, createArticle, updateArticle, deleteArticle } from '../../data/database'
import { newsCategories } from '../../data/adminData'
import AddNewsForm from './AddNewsForm'
import NewsTable from './NewsTable'
import '../../styles/NewsManagement.css'

function NewsManagement() {
  const [articles, setArticles] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingArticle, setEditingArticle] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')

  // Load articles from database
  const loadArticles = () => {
    const dbArticles = getArticles()
    setArticles(dbArticles)
  }

  useEffect(() => {
    loadArticles()
    // Real-time polling
    const interval = setInterval(loadArticles, 2000)
    return () => clearInterval(interval)
  }, [])

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = filterCategory === 'All' || article.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const handleAddArticle = (newArticle) => {
    createArticle(newArticle)
    loadArticles()
    setShowForm(false)
  }

  const handleUpdateArticle = (updatedArticle) => {
    updateArticle(updatedArticle.id, updatedArticle)
    loadArticles()
    setEditingArticle(null)
    setShowForm(false)
  }

  const handleDeleteArticle = (id) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      deleteArticle(id)
      loadArticles()
    }
  }

  const handleEditArticle = (article) => {
    setEditingArticle(article)
    setShowForm(true)
  }

  return (
    <div className="news-management">
      <div className="nm-header">
        <div className="nm-header-text">
          <h1>📰 News Management</h1>
          <p>Create, edit, and manage all news articles</p>
        </div>
        <button 
          className="btn-add-news"
          onClick={() => {
            setEditingArticle(null)
            setShowForm(!showForm)
          }}
        >
          {showForm ? '✕ Cancel' : '➕ Add New Article'}
        </button>
      </div>

      {showForm && (
        <div className="add-news-form-container">
          <AddNewsForm 
            categories={newsCategories}
            onSubmit={editingArticle ? handleUpdateArticle : handleAddArticle}
            editingArticle={editingArticle}
          />
        </div>
      )}

      {!showForm && (
        <div className="nm-filters">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select 
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Categories</option>
          {newsCategories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      )}

      <NewsTable 
        articles={filteredArticles}
        onEdit={handleEditArticle}
        onDelete={handleDeleteArticle}
      />
    </div>
  )
}

export default NewsManagement
