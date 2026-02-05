import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authenticateUser } from '../data/database'
import '../styles/Login.css'

function Login() {
  const [userType, setUserType] = useState('user') // 'user' or 'admin'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  // Demo admin credentials
  const adminCredentials = {
    email: 'admin@example.com',
    password: 'admin123'
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    setTimeout(() => {
      if (userType === 'admin') {
        // Admin login with demo credentials
        if (email === adminCredentials.email && password === adminCredentials.password) {
          localStorage.setItem('isLoggedIn', 'true')
          localStorage.setItem('userType', 'admin')
          localStorage.setItem('userEmail', email)
          localStorage.setItem('userId', '0') // Admin has ID 0
          navigate('/admin-dashboard')
        } else {
          setError('Invalid admin credentials')
        }
      } else {
        // User login from database
        const result = authenticateUser(email, password)
        if (result.success) {
          localStorage.setItem('isLoggedIn', 'true')
          localStorage.setItem('userType', 'user')
          localStorage.setItem('userEmail', email)
          localStorage.setItem('userId', result.user.id.toString())
          localStorage.setItem('userName', result.user.name)
          navigate('/')
        } else {
          setError(result.error)
        }
      }
      setIsLoading(false)
    }, 500)
  }

  const handleDemoAdminLogin = () => {
    setEmail(adminCredentials.email)
    setPassword(adminCredentials.password)
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">📰NewsKrish</h1>
        <h2>{userType === 'admin' ? 'Admin Login' : 'User Login'}</h2>

        <div className="user-type-toggle">
          <button
            className={`toggle-btn ${userType === 'user' ? 'active' : ''}`}
            onClick={() => {
              setUserType('user')
              setError('')
              setEmail('')
              setPassword('')
            }}
          >
            User Login
          </button>
          <button
            className={`toggle-btn ${userType === 'admin' ? 'active' : ''}`}
            onClick={() => {
              setUserType('admin')
              setError('')
              setEmail('')
              setPassword('')
            }}
          >
            Admin Login
          </button>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button
            type="submit"
            className="login-btn"
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {userType === 'admin' && (
          <div className="demo-credentials">
            <p>Admin Demo Credentials:</p>
            <p><strong>Email:</strong> {adminCredentials.email}</p>
            <p><strong>Password:</strong> {adminCredentials.password}</p>
            <button
              type="button"
              className="demo-btn"
              onClick={handleDemoAdminLogin}
            >
              Use Demo Admin Credentials
            </button>
          </div>
        )}

        {userType === 'user' && (
          <div className="signup-link-box">
            <p>Don't have an account?</p>
            <Link to="/signup" className="signup-link">Create Account</Link>
          </div>
        )}

        <div className="login-info">
          <h3>{userType === 'admin' ? 'Admin Features:' : 'User Features:'}</h3>
          <ul>
            {userType === 'admin' ? (
              <>
                <li>✓ Manage all news articles</li>
                <li>✓ Monitor user comments</li>
                <li>✓ Block/Unblock users</li>
                <li>✓ View analytics</li>
              </>
            ) : (
              <>
                <li>✓ Read latest news</li>
                <li>✓ Browse by categories</li>
                <li>✓ Comment on articles</li>
                <li>✓ Save favorite articles</li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Login
