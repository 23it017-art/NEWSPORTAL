import { useState, useEffect } from 'react'
import { getUsers, blockUser, unblockUser, deleteUser } from '../../data/database'
import '../../styles/UserManagement.css'

function UserManagement() {
  const [users, setUsers] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  useEffect(() => {
    loadUsers()
    // Poll for updates every 2 seconds
    const interval = setInterval(loadUsers, 2000)
    return () => clearInterval(interval)
  }, [])

  const loadUsers = () => {
    const allUsers = getUsers()
    setUsers(allUsers)
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === 'All' || user.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleBlockUser = (id) => {
    if (window.confirm('Are you sure you want to block this user?')) {
      blockUser(id)
      loadUsers()
    }
  }

  const handleUnblockUser = (id) => {
    if (window.confirm('Are you sure you want to unblock this user?')) {
      unblockUser(id)
      loadUsers()
    }
  }

  const handleDeleteUser = (id) => {
    if (window.confirm('Are you sure you want to permanently delete this user? This cannot be undone.')) {
      deleteUser(id)
      loadUsers()
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="user-management">
      <div className="um-header">
        <h1>👥 User Management</h1>
        <p>Manage registered users and permissions</p>
      </div>

      <div className="um-filters">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select 
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Users</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

      <div className="users-table-container">
        {filteredUsers.length > 0 ? (
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Join Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id} className={`status-${user.status}`}>
                  <td className="user-name">{user.name}</td>
                  <td className="user-email">{user.email}</td>
                  <td>
                    <span className={`status-badge ${user.status}`}>
                      {user.status === 'active' ? '🟢 Active' : '🔴 Blocked'}
                    </span>
                  </td>
                  <td>{formatDate(user.joinDate)}</td>
                  <td className="actions">
                    {user.status === 'active' ? (
                      <button 
                        className="btn-status block"
                        onClick={() => handleBlockUser(user.id)}
                      >
                        🚫 Block
                      </button>
                    ) : (
                      <button 
                        className="btn-status unblock"
                        onClick={() => handleUnblockUser(user.id)}
                      >
                        ✅ Unblock
                      </button>
                    )}
                    <button 
                      className="btn-delete"
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="no-users">
            <p>👤 No users found</p>
          </div>
        )}
      </div>

      <div className="um-stats">
        <div className="stat">
          <span className="label">Total Users:</span>
          <span className="value">{users.length}</span>
        </div>
        <div className="stat">
          <span className="label">Active:</span>
          <span className="value">{users.filter(u => u.status === 'active').length}</span>
        </div>
        <div className="stat">
          <span className="label">Blocked:</span>
          <span className="value">{users.filter(u => u.status === 'blocked').length}</span>
        </div>
      </div>
    </div>
  )
}

export default UserManagement
