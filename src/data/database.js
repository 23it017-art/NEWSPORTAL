// Database functions using localStorage
// This acts as a simple database for the application

const DB_KEYS = {
  USERS: 'news_users',
  ARTICLES: 'news_articles',
  COMMENTS: 'news_comments',
  BOOKMARKS: 'news_bookmarks',
  LIKES: 'news_likes'
}

// Initialize database on first load
export const initializeDatabase = () => {
  // Initialize users (empty, no default users)
  if (!localStorage.getItem(DB_KEYS.USERS)) {
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify([]))
  }

  // Initialize articles from newsData
  if (!localStorage.getItem(DB_KEYS.ARTICLES)) {
    const defaultArticles = [
      {
        id: 1,
        title: "Breaking: New Technology Revolution in AI",
        description: "Artificial Intelligence breakthrough announced with revolutionary capabilities...",
        content: "Artificial Intelligence has reached a new milestone...",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=300&fit=crop",
        category: "Technology",
        author: "John Smith",
        source: "Tech World",
        publishDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        viewCount: 0,
        breakingNews: false,
        allowComments: true
      },
      {
        id: 2,
        title: "India Wins Cricket World Cup in Thrilling Final",
        description: "India clinches the world cup title in an exciting match...",
        content: "In an exhilarating cricket encounter...",
        image: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=600&h=300&fit=crop",
        category: "Sports",
        author: "Michael Johnson",
        source: "Sports Daily",
        publishDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        viewCount: 0,
        breakingNews: false,
        allowComments: true
      },
      {
        id: 3,
        title: "Latest Python Framework Transforms Web Development",
        description: "New framework offers unprecedented speed...",
        content: "A new Python framework has been released...",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&h=300&fit=crop",
        category: "Technology",
        author: "Sarah Williams",
        source: "Dev News",
        publishDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        viewCount: 0,
        breakingNews: false,
        allowComments: true
      },
      {
        id: 4,
        title: "Football League: Top Teams Face Off This Weekend",
        description: "Exciting matches scheduled...",
        content: "The football league is heating up...",
        image: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=600&h=300&fit=crop",
        category: "Sports",
        author: "David Brown",
        source: "Sports News",
        publishDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        viewCount: 0,
        breakingNews: false,
        allowComments: true
      },
      {
        id: 5,
        title: "Quantum Computing Reaches Major Milestone",
        description: "Scientists achieve quantum advantage...",
        content: "Scientists at leading research institutions...",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=300&fit=crop",
        category: "Technology",
        author: "Emily Chen",
        source: "Science Daily",
        publishDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        viewCount: 0,
        breakingNews: false,
        allowComments: true
      },
      {
        id: 6,
        title: "Tennis Legend Announces Retirement",
        description: "One of the greatest tennis players bids farewell...",
        content: "After an illustrious career spanning 20 years...",
        image: "https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=600&h=300&fit=crop",
        category: "Sports",
        author: "Robert Martinez",
        source: "Sports Daily",
        publishDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
        viewCount: 0,
        breakingNews: false,
        allowComments: true
      },
      {
        id: 7,
        title: "Virtual Reality Gaming Takes Off",
        description: "New VR technology creates immersive gaming...",
        content: "The gaming industry is experiencing a revolution...",
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=600&h=300&fit=crop",
        category: "Technology",
        author: "Jessica Lee",
        source: "Tech Weekly",
        publishDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        viewCount: 0,
        breakingNews: false,
        allowComments: true
      },
      {
        id: 8,
        title: "Basketball Stars Face Off in Championship Finals",
        description: "The most exciting basketball tournament...",
        content: "The NBA championship finals are here!",
        image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=300&fit=crop",
        category: "Sports",
        author: "James Wilson",
        source: "Sports News",
        publishDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        viewCount: 0,
        breakingNews: false,
        allowComments: true
      },
      {
        id: 9,
        title: "Cybersecurity Threats Increase - Stay Protected",
        description: "New report reveals rising cybersecurity threats...",
        content: "A comprehensive cybersecurity report reveals...",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=300&fit=crop",
        category: "Technology",
        author: "Alex Kumar",
        source: "Cyber News",
        publishDate: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
        viewCount: 0,
        breakingNews: false,
        allowComments: true
      },
      {
        id: 10,
        title: "Olympic Games 2024: Record-Breaking Performances",
        description: "Athletes achieve remarkable records...",
        content: "The Olympic Games 2024 witnessed record-breaking performances...",
        image: "https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=600&h=300&fit=crop",
        category: "Sports",
        author: "Patricia Garcia",
        source: "Sports News",
        publishDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        viewCount: 0,
        breakingNews: false,
        allowComments: true
      }
    ]
    localStorage.setItem(DB_KEYS.ARTICLES, JSON.stringify(defaultArticles))
  }

  // Initialize comments (empty, created by users)
  if (!localStorage.getItem(DB_KEYS.COMMENTS)) {
    localStorage.setItem(DB_KEYS.COMMENTS, JSON.stringify([]))
  }

  // Initialize bookmarks (user bookmarks)
  if (!localStorage.getItem(DB_KEYS.BOOKMARKS)) {
    localStorage.setItem(DB_KEYS.BOOKMARKS, JSON.stringify({}))
  }

  // Initialize likes (user likes on articles)
  if (!localStorage.getItem(DB_KEYS.LIKES)) {
    localStorage.setItem(DB_KEYS.LIKES, JSON.stringify({}))
  }
}

// ============ USER MANAGEMENT ============
export const registerUser = (email, password, name) => {
  const users = getUsers()
  
  // Check if email already exists
  if (users.find(u => u.email === email)) {
    return { success: false, error: 'Email already registered' }
  }

  const newUser = {
    id: Math.max(...users.map(u => u.id), 0) + 1,
    email,
    password, // In production, hash this!
    name,
    joinDate: new Date().toISOString(),
    status: 'active'
  }

  users.push(newUser)
  localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users))
  
  return { success: true, user: newUser }
}

export const getUsers = () => {
  const data = localStorage.getItem(DB_KEYS.USERS)
  return data ? JSON.parse(data) : []
}

export const getUserById = (id) => {
  const users = getUsers()
  return users.find(u => u.id === id)
}

export const authenticateUser = (email, password) => {
  const users = getUsers()
  const user = users.find(u => u.email === email && u.password === password)
  
  if (!user) {
    return { success: false, error: 'Invalid email or password' }
  }

  if (user.status === 'blocked') {
    return { success: false, error: 'Your account has been blocked by admin' }
  }

  return { success: true, user }
}

export const blockUser = (userId) => {
  const users = getUsers()
  const user = users.find(u => u.id === userId)
  if (user) {
    user.status = 'blocked'
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users))
    return true
  }
  return false
}

export const unblockUser = (userId) => {
  const users = getUsers()
  const user = users.find(u => u.id === userId)
  if (user) {
    user.status = 'active'
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users))
    return true
  }
  return false
}

export const deleteUser = (userId) => {
  const users = getUsers()
  const filtered = users.filter(u => u.id !== userId)
  localStorage.setItem(DB_KEYS.USERS, JSON.stringify(filtered))
  return true
}

// ============ ARTICLE MANAGEMENT ============
export const getArticles = () => {
  const data = localStorage.getItem(DB_KEYS.ARTICLES)
  return data ? JSON.parse(data) : []
}

export const getArticleById = (id) => {
  const articles = getArticles()
  return articles.find(a => a.id === id)
}

export const createArticle = (articleData) => {
  const articles = getArticles()
  const newArticle = {
    ...articleData,
    id: Math.max(...articles.map(a => a.id), 0) + 1,
    publishDate: new Date(articleData.publishDate).toISOString(),
    viewCount: 0,
    breakingNews: articleData.breakingNews || false,
    allowComments: articleData.allowComments !== false
  }
  articles.push(newArticle)
  localStorage.setItem(DB_KEYS.ARTICLES, JSON.stringify(articles))
  return newArticle
}

export const updateArticle = (id, updatedData) => {
  const articles = getArticles()
  const article = articles.find(a => a.id === id)
  if (article) {
    Object.assign(article, updatedData)
    localStorage.setItem(DB_KEYS.ARTICLES, JSON.stringify(articles))
    return article
  }
  return null
}

export const deleteArticle = (id) => {
  const articles = getArticles()
  const filtered = articles.filter(a => a.id !== id)
  localStorage.setItem(DB_KEYS.ARTICLES, JSON.stringify(filtered))
  return true
}

export const incrementArticleView = (articleId, userId) => {
  const articles = getArticles()
  const article = articles.find(a => a.id === articleId)
  if (article) {
    article.viewCount = (article.viewCount || 0) + 1
    localStorage.setItem(DB_KEYS.ARTICLES, JSON.stringify(articles))
  }
}

// ============ COMMENT MANAGEMENT ============
export const getComments = () => {
  const data = localStorage.getItem(DB_KEYS.COMMENTS)
  return data ? JSON.parse(data) : []
}

export const getArticleComments = (articleId) => {
  const comments = getComments()
  return comments.filter(c => c.articleId === articleId)
}

export const addComment = (articleId, userId, text, userName) => {
  const comments = getComments()
  const newComment = {
    id: Math.max(...comments.map(c => c.id), 0) + 1,
    articleId,
    userId,
    userName,
    text,
    date: new Date().toISOString(),
    status: 'approved' // Auto-approve for now
  }
  comments.push(newComment)
  localStorage.setItem(DB_KEYS.COMMENTS, JSON.stringify(comments))
  return newComment
}

export const deleteComment = (commentId) => {
  const comments = getComments()
  const filtered = comments.filter(c => c.id !== commentId)
  localStorage.setItem(DB_KEYS.COMMENTS, JSON.stringify(filtered))
  return true
}

export const approveComment = (commentId) => {
  const comments = getComments()
  const comment = comments.find(c => c.id === commentId)
  if (comment) {
    comment.status = 'approved'
    localStorage.setItem(DB_KEYS.COMMENTS, JSON.stringify(comments))
    return true
  }
  return false
}

export const rejectComment = (commentId) => {
  const comments = getComments()
  const comment = comments.find(c => c.id === commentId)
  if (comment) {
    comment.status = 'pending'
    localStorage.setItem(DB_KEYS.COMMENTS, JSON.stringify(comments))
    return true
  }
  return false
}

// ============ LIKES MANAGEMENT ============
export const getLikesByArticle = (articleId) => {
  const likes = localStorage.getItem(DB_KEYS.LIKES)
  const likesData = likes ? JSON.parse(likes) : {}
  return likesData[articleId] || []
}

export const toggleLike = (articleId, userId) => {
  const likes = localStorage.getItem(DB_KEYS.LIKES)
  const likesData = likes ? JSON.parse(likes) : {}

  if (!likesData[articleId]) {
    likesData[articleId] = []
  }

  const index = likesData[articleId].indexOf(userId)
  if (index > -1) {
    likesData[articleId].splice(index, 1)
  } else {
    likesData[articleId].push(userId)
  }

  localStorage.setItem(DB_KEYS.LIKES, JSON.stringify(likesData))
  return likesData[articleId].length
}

export const isArticleLiked = (articleId, userId) => {
  const likes = getLikesByArticle(articleId)
  return likes.includes(userId)
}

export const getArticleLikeCount = (articleId) => {
  const likes = getLikesByArticle(articleId)
  return likes.length
}

// ============ BOOKMARKS MANAGEMENT ============
export const getBookmarks = (userId) => {
  const bookmarks = localStorage.getItem(DB_KEYS.BOOKMARKS)
  const bookmarksData = bookmarks ? JSON.parse(bookmarks) : {}
  return bookmarksData[userId] || []
}

export const toggleBookmark = (articleId, userId) => {
  const bookmarks = localStorage.getItem(DB_KEYS.BOOKMARKS)
  const bookmarksData = bookmarks ? JSON.parse(bookmarks) : {}

  if (!bookmarksData[userId]) {
    bookmarksData[userId] = []
  }

  const index = bookmarksData[userId].indexOf(articleId)
  if (index > -1) {
    bookmarksData[userId].splice(index, 1)
  } else {
    bookmarksData[userId].push(articleId)
  }

  localStorage.setItem(DB_KEYS.BOOKMARKS, JSON.stringify(bookmarksData))
  return bookmarksData[userId]
}

export const isArticleBookmarked = (articleId, userId) => {
  const bookmarks = getBookmarks(userId)
  return bookmarks.includes(articleId)
}

// ============ ADMIN STATS ============
export const getAdminStatsData = () => {
  const articles = getArticles()
  const users = getUsers()
  const comments = getComments()

  const totalViews = articles.reduce((sum, a) => sum + (a.viewCount || 0), 0)
  const mostViewedArticle = articles.reduce((max, a) => 
    (a.viewCount || 0) > (max.viewCount || 0) ? a : max
  , articles[0])

  return {
    totalArticles: articles.length,
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    blockedUsers: users.filter(u => u.status === 'blocked').length,
    totalComments: comments.length,
    pendingComments: comments.filter(c => c.status === 'pending').length,
    approvedComments: comments.filter(c => c.status === 'approved').length,
    totalViews,
    mostViewedArticle
  }
}
