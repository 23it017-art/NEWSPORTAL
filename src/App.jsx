import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import { initializeDatabase } from './data/database'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Feedback from './pages/Feedback'
import BreakingNews from './pages/BreakingNews'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AdminDashboard from './pages/AdminDashboard'
import Article from './pages/Article'
import Profile from './pages/Profile'
import Bookmarks from './pages/Bookmarks'
import './App.css'
import './styles/Home.css'
import './styles/BreakingNews.css'
import Technology from "./pages/Technology";
import Sports from "./pages/Sports"; 


function AppContent() {
  const [sessionChecked, setSessionChecked] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Initialize database on app load
    initializeDatabase()

    // Validate and restore admin session if exists
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    const userType = localStorage.getItem('userType')
    const userEmail = localStorage.getItem('userEmail')

    if (isLoggedIn && userType === 'admin' && userEmail) {
      // Admin session is valid, keep them logged in
      console.log('✅ Admin session restored:', userEmail)
    }

    setSessionChecked(true)
  }, [])

  if (!sessionChecked) {
    return <div className="loading">Loading...</div>
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="*" element={
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/article/:id" element={<Article />} />
            <Route path="/breaking-news" element={<BreakingNews />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/sports" element={<Sports />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
          </Routes>
        </>
      } />
    </Routes>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
