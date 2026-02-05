import { useNavigate } from 'react-router-dom'
import '../styles/AdminNav.css'

function AdminNav({ activeTab, setActiveTab }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userType')
    localStorage.removeItem('userEmail')
    navigate('/login')
  }

  const tabs = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'news', label: '📰 News', icon: '📰' },
    { id: 'users', label: '👥 Users', icon: '👥' },
    { id: 'comments', label: '💬 Comments', icon: '💬' }
  ]

  return (
    <nav className="admin-nav">
      <div className="admin-logo">
        <h2>🎛️ Control Room</h2>
        <p>Admin Panel</p>
      </div>

      <div className="nav-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.icon} {tab.label}</span>
          </button>
        ))}
      </div>

      <div className="nav-footer">
        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
    </nav>
  )
}

export default AdminNav
