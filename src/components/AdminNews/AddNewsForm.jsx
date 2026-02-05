import { useState, useEffect } from 'react'
import '../../styles/AddNewsForm.css'

function AddNewsForm({ categories = [], onSubmit, editingArticle }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    category: 'Technology',
    author: '',
    source: '',
    image: '',
    publishDate: new Date().toISOString().split('T')[0],
    breakingNews: false,
    allowComments: true
  })

  useEffect(() => {
    if (editingArticle) {
      setFormData({
        title: editingArticle.title || '',
        description: editingArticle.description || '',
        content: editingArticle.content || '',
        category: editingArticle.category || 'Technology',
        author: editingArticle.author || '',
        source: editingArticle.source || '',
        image: editingArticle.image || '',
        publishDate: editingArticle.publishDate ? new Date(editingArticle.publishDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        breakingNews: editingArticle.breakingNews || false,
        allowComments: editingArticle.allowComments !== false ? true : false
      })
    }
  }, [editingArticle])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.title || !formData.description || !formData.content || !formData.author) {
      alert('Please fill in all required fields')
      return
    }

    const article = {
      ...formData,
      publishDate: new Date(formData.publishDate),
      ...(editingArticle && { id: editingArticle.id })
    }

    onSubmit(article)
  }

  return (
    <>
      <div className="form-header">
        <h2>{editingArticle ? '✏️ Edit Article' : '📝 Create New Article'}</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="add-news-form">
        <div className="form-group full">
          <label>Article Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter article title"
            required
          />
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            {categories && categories.length > 0 ? (
              categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))
            ) : (
              <>
                <option value="Technology">Technology</option>
                <option value="Sports">Sports</option>
                <option value="Breaking News">Breaking News</option>
              </>
            )}
          </select>
        </div>

        <div className="form-group">
          <label>Author *</label>
          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Author name"
            required
          />
        </div>

        <div className="form-group">
          <label>Source</label>
          <input
            type="text"
            name="source"
            value={formData.source}
            onChange={handleChange}
            placeholder="News source"
          />
        </div>

        <div className="form-group full">
          <label>Short Description *</label>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Brief description (appears in card)"
            required
          />
        </div>

        <div className="form-group full">
          <label>Full Content *</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Full article content"
            required
          ></textarea>
        </div>

        <div className="form-group full">
          <label>Image URL</label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
              placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="form-group">
          <label>Publish Date</label>
          <input
            type="date"
            name="publishDate"
            value={formData.publishDate}
            onChange={handleChange}
          />
        </div>

        <div className="checkbox-group">
          <div className="checkbox-item">
            <input
              type="checkbox"
              id="breaking"
              name="breakingNews"
              checked={formData.breakingNews}
              onChange={handleChange}
            />
            <label htmlFor="breaking">🚨 Breaking News</label>
          </div>

          <div className="checkbox-item">
            <input
              type="checkbox"
              id="comments"
              name="allowComments"
              checked={formData.allowComments}
              onChange={handleChange}
            />
            <label htmlFor="comments">💬 Allow Comments</label>
          </div>
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn-submit">
            {editingArticle ? '✏️ Update Article' : '📝 Create Article'}
          </button>
          <button type="reset" className="btn-reset">
            Clear Form
          </button>
        </div>
      </form>
    </>
  )
}

export default AddNewsForm
