import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import '../styles/Navbar.css'

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userType, setUserType] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const checkLoginStatus = () => {
      const loggedIn = localStorage.getItem('isLoggedIn')
      const type = localStorage.getItem('userType')
      setIsLoggedIn(!!loggedIn)
      setUserType(type || '')
    }

    checkLoginStatus()
    
    // Listen for storage changes
    window.addEventListener('storage', checkLoginStatus)
    return () => window.removeEventListener('storage', checkLoginStatus)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userType')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userId')
    localStorage.removeItem('userName')
    setIsLoggedIn(false)
    setUserType('')
    navigate('/')
  }

  const handleAdminPanel = () => {
    navigate('/admin-dashboard')
  }

  return (
    <nav className="navbar">
      <div className="navbar1">
        <h1>📰NewsKrish</h1>
        <li className="nav2">
            <Link to="/" className="nav-link"> Home </Link>
            <Link to="/breaking-news" className="nav-link">Breaking News</Link>
            <Link to="/technology" className="nav-link">Technology</Link>        
            <Link to="/sports" className="nav-link">Sports</Link>                 
            <Link to="/feedback" className="nav-link">Feedback</Link>
            {isLoggedIn ? (
              <div className="user-menu">
                <span className="user-badge">
                  {userType === 'admin' ? '👨‍💼 Admin' : '👤 User'}
                </span>
                {userType === 'admin' && (
                  <button className="admin-panel-link" onClick={handleAdminPanel}>
                    🛡️ Admin Panel
                  </button>
                )}
                <Link to="/profile" className="nav-link profile-link">
                  Profile
                </Link>
                <button className="logout-link" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="nav-link login-link">Login</Link>
            )}
        </li>
      </div>
    </nav>
  )
}

export default Navbar
