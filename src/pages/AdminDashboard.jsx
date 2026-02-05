import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminNav from '../components/AdminNav'
import AdminStats from '../components/AdminStats'
import NewsManagement from '../components/AdminNews/NewsManagement'
import UserManagement from '../components/AdminUsers/UserManagement'
import CommentManagement from '../components/AdminComments/CommentManagement'
import '../styles/AdminDashboard.css'

function AdminDashboard() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('dashboard')

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    const userType = localStorage.getItem('userType')

    if (!isLoggedIn || userType !== 'admin') {
      navigate('/login')
      return
    }
  }, [navigate])

  return (
    <div className="admin-dashboard-container">
      <AdminNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="admin-content">
        {activeTab === 'dashboard' && <AdminStats />}
        {activeTab === 'news' && <NewsManagement />}
        {activeTab === 'users' && <UserManagement />}
        {activeTab === 'comments' && <CommentManagement />}
      </div>
    </div>
  )
}

export default AdminDashboard
