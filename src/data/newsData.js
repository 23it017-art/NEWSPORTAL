export const newsArticles = [
  {
    id: 1,
    title: "Breaking: New Technology Revolution in AI",
    description: "Artificial Intelligence breakthrough announced with revolutionary capabilities...",
    content: "Artificial Intelligence has reached a new milestone...",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=300&fit=crop", // AI neural network
    category: "Technology",
    author: "John Smith",
    source: "Tech World",
    publishDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    viewCount: 1250,
    likes: 320,
    comments: []
  },
  {
    id: 2,
    title: "India Wins Cricket World Cup in Thrilling Final",
    description: "India clinches the world cup title in an exciting match...",
    content: "In an exhilarating cricket encounter...",
    image: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=600&h=300&fit=crop", // cricket action
    category: "Sports",
    author: "Michael Johnson",
    source: "Sports Daily",
    publishDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    viewCount: 2100,
    likes: 580,
    comments: []
  },
  {
    id: 3,
    title: "Latest Python Framework Transforms Web Development",
    description: "New framework offers unprecedented speed...",
    content: "A new Python framework has been released...",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&h=300&fit=crop", // coding
    category: "Technology",
    author: "Sarah Williams",
    source: "Dev News",
    publishDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    viewCount: 890,
    likes: 245,
    comments: []
  },
  {
    id: 4,
    title: "Football League: Top Teams Face Off This Weekend",
    description: "Exciting matches scheduled...",
    content: "The football league is heating up...",
    image:"https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=600&h=300&fit=crop",
    category: "Sports",
    author: "David Brown",
    source: "Sports News",
    publishDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    viewCount: 1540,
    likes: 410,
    comments: []
  },
  {
    id: 5,
    title: "Quantum Computing Reaches Major Milestone",
    description: "Scientists achieve quantum advantage...",
    content: "Scientists at leading research institutions...",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=300&fit=crop", // quantum processor
    category: "Technology",
    author: "Emily Chen",
    source: "Science Daily",
    publishDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    viewCount: 2340,
    likes: 680,
    comments: []
  },
  {
    id: 6,
    title: "Tennis Legend Announces Retirement",
    description: "One of the greatest tennis players bids farewell...",
    content: "After an illustrious career spanning 20 years...",
    image: "https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=600&h=300&fit=crop", // tennis
    category: "Sports",
    author: "Robert Martinez",
    source: "Sports Daily",
    publishDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    viewCount: 3100,
    likes: 920,
    comments: []
  },
  {
    id: 7,
    title: "Virtual Reality Gaming Takes Off",
    description: "New VR technology creates immersive gaming...",
    content: "The gaming industry is experiencing a revolution...",
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=600&h=300&fit=crop", // VR headset
    category: "Technology",
    author: "Jessica Lee",
    source: "Tech Weekly",
    publishDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    viewCount: 1680,
    likes: 425,
    comments: []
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
    publishDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    viewCount: 2540,
    likes: 710,
    comments: []
  },
  {
    id: 9,
    title: "Cybersecurity Threats Increase - Stay Protected",
    description: "New report reveals rising cybersecurity threats...",
    content: "A comprehensive cybersecurity report reveals...",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=300&fit=crop", // cyber security
    category: "Technology",
    author: "Alex Kumar",
    source: "Cyber News",
    publishDate: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
    viewCount: 1420,
    likes: 385,
    comments: []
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
    publishDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    viewCount: 3800,
    likes: 1050,
    comments: []
  }
];


export const getUserData = (email) => {
  return {
    name: email.split('@')[0],
    email: email,
    profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=" + email,
    joinDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    bio: "News enthusiast and passionate reader"
  };
};

// CRUD Operations for News Articles
export const addNewsArticle = (article) => {
  const newId = Math.max(...newsArticles.map(a => a.id), 0) + 1;
  const newArticle = {
    ...article,
    id: newId,
    viewCount: 0,
    likes: 0,
    comments: []
  };
  newsArticles.push(newArticle);
  return newArticle;
};

export const updateNewsArticle = (id, updatedData) => {
  const index = newsArticles.findIndex(a => a.id === id);
  if (index !== -1) {
    newsArticles[index] = { ...newsArticles[index], ...updatedData };
    return newsArticles[index];
  }
  return null;
};

export const deleteNewsArticle = (id) => {
  const index = newsArticles.findIndex(a => a.id === id);
  if (index !== -1) {
    newsArticles.splice(index, 1);
    return true;
  }
  return false;
};
