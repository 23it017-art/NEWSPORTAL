import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getUsers } from '../data/database'
import '../styles/Profile.css'

function Profile() {
  const navigate = useNavigate()
  const [userData, setUserData] = useState(null)
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [passwordSuccess, setPasswordSuccess] = useState('')

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    const userId = localStorage.getItem('userId')
    const userEmail = localStorage.getItem('userEmail')

    if (!isLoggedIn || !userId) {
      navigate('/login')
      return
    }

    // Check if user is blocked
    const users = getUsers()
    const user = users.find(u => u.id === parseInt(userId))
    
    if (user && user.status === 'blocked') {
      // Clear login data and redirect to login with message
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('userId')
      localStorage.removeItem('userEmail')
      localStorage.removeItem('userName')
      localStorage.removeItem('userType')
      alert('Your account has been blocked by admin. You cannot access this page.')
      navigate('/login')
      return
    }

    if (user) {
      setUserData(user)
    }
  }, [navigate])

  const handleChangePassword = (e) => {
    e.preventDefault()
    setPasswordError('')
    setPasswordSuccess('')

    // Demo password check
    const demoPassword = 'user123'
    if (oldPassword !== demoPassword) {
      setPasswordError('Old password is incorrect')
      return
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match')
      return
    }

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters')
      return
    }

    // In a real app, this would be saved to backend
    setPasswordSuccess('Password changed successfully!')
    setOldPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setTimeout(() => setShowPasswordForm(false), 2000)
  }

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userType')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userId')
    localStorage.removeItem('userName')
    navigate('/login')
  }

  if (!userData) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>My Profile</h1>
      </div>

      <div className="profile-content">
        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-avatar">
            <img src={userData.profilePicture} alt="Profile" />
          </div>

          <div className="profile-info">
            <h2>{userData.name}</h2>
            <p className="email">{userData.email}</p>
            <p className="bio">{userData.bio}</p>
            <p className="join-date">Joined {new Date(userData.joinDate).toLocaleDateString()}</p>
          </div>

          <div className="profile-buttons">
            <button 
              className="btn btn-secondary" 
              onClick={() => setShowPasswordForm(!showPasswordForm)}
            >
              {showPasswordForm ? '✕ Cancel' : '🔑 Change Password'}
            </button>
            <button className="btn btn-danger" onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>
        </div>

        {/* Change Password Form */}
        {showPasswordForm && (
          <div className="password-form-card">
            <h3>Change Password</h3>
            <form onSubmit={handleChangePassword}>
              <div className="form-group">
                <label htmlFor="oldPassword">Current Password</label>
                <input
                  type="password"
                  id="oldPassword"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="Enter current password"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="newPassword">New Password</label>
                <input
                  type="password"
                  id="newPassword"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm New Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  required
                />
              </div>

              {passwordError && <div className="error-message">{passwordError}</div>}
              {passwordSuccess && <div className="success-message">{passwordSuccess}</div>}

              <button type="submit" className="btn btn-primary">
                Update Password
              </button>
            </form>
          </div>
        )}

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🔖</div>
            <h4>Bookmarks</h4>
            <p className="stat-number">{JSON.parse(localStorage.getItem('bookmarks'))?.length || 0}</p>
            <Link to="/bookmarks" className="stat-link">View all →</Link>
          </div>

          <div className="stat-card">
            <div className="stat-icon">❤️</div>
            <h4>Liked Articles</h4>
            <p className="stat-number">{JSON.parse(localStorage.getItem('likedArticles'))?.length || 0}</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💬</div>
            <h4>Comments Posted</h4>
            <p className="stat-number">0</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📰</div>
            <h4>Articles Read</h4>
            <p className="stat-number">0</p>
          </div>
        </div>

        {/* Account Settings */}
        <div className="settings-card">
          <h3>Account Settings</h3>
          <ul className="settings-list">
            <li>
              <span>Email Notifications</span>
              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span className="toggle-slider"></span>
              </label>
            </li>
            <li>
              <span>Newsletter Subscription</span>
              <label className="toggle">
                <input type="checkbox" />
                <span className="toggle-slider"></span>
              </label>
            </li>
            <li>
              <span>Dark Mode</span>
              <label className="toggle">
                <input type="checkbox" />
                <span className="toggle-slider"></span>
              </label>
            </li>
            <li>
              <span>Two-Factor Authentication</span>
              <label className="toggle">
                <input type="checkbox" />
                <span className="toggle-slider"></span>
              </label>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Profile
