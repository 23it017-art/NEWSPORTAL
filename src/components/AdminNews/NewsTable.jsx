import '../../styles/NewsTable.css'

function NewsTable({ articles, onEdit, onDelete }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="news-table-container">
      {articles.length > 0 ? (
        <table className="news-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Author</th>
              <th>Date</th>
              <th>Views</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map(article => (
              <tr key={article.id}>
                <td className="title-cell">
                  <div className="title-content">
                    <strong>{article.title}</strong>
                    <span className="description">{article.description}</span>
                  </div>
                </td>
                <td>
                  <span className="category-badge">{article.category}</span>
                </td>
                <td>{article.author}</td>
                <td>{formatDate(article.publishDate)}</td>
                <td className="views">{article.viewCount}</td>
                <td className="actions">
                  <button 
                    className="btn-edit"
                    onClick={() => onEdit(article)}
                    title="Edit article"
                  >
                    ✏️
                  </button>
                  <button 
                    className="btn-delete"
                    onClick={() => onDelete(article.id)}
                    title="Delete article"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="no-articles">
          <p>📰 No articles found</p>
        </div>
      )}
    </div>
  )
}

export default NewsTable
