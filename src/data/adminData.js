// Admin data store - this would be replaced by backend API in production
export let adminUsers = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    status: "active",
    joinDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    status: "active",
    joinDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)
  },
  {
    id: 3,
    name: "Charlie Brown",
    email: "charlie@example.com",
    status: "blocked",
    joinDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  }
];

export let adminComments = [
  {
    id: 1,
    articleId: 1,
    articleTitle: "Breaking: New Technology Revolution in AI",
    user: "User1",
    text: "Amazing technology!",
    date: new Date(Date.now() - 1 * 60 * 60 * 1000),
    status: "approved"
  },
  {
    id: 2,
    articleId: 2,
    articleTitle: "India Wins Cricket World Cup in Thrilling Final",
    user: "SportsLover",
    text: "What a match!",
    date: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: "approved"
  },
  {
    id: 3,
    articleId: 3,
    articleTitle: "Latest Python Framework",
    user: "Spammer",
    text: "Buy cheap products now!!!",
    date: new Date(Date.now() - 30 * 60 * 1000),
    status: "pending"
  }
];

export const newsCategories = [
  "Technology",
  "Sports",
  "Breaking News",
  "Politics",
  "Entertainment",
  "Business",
  "Health",
  "Science"
];

export const getAdminStats = (articles) => {
  return {
    totalArticles: articles.length,
    totalUsers: adminUsers.length,
    totalComments: adminComments.length,
    activeUsers: adminUsers.filter(u => u.status === 'active').length,
    blockedUsers: adminUsers.filter(u => u.status === 'blocked').length,
    todaysViews: articles.reduce((acc, article) => acc + article.viewCount, 0),
    mostViewed: articles.length > 0 ? articles.reduce((prev, current) => 
      (prev.viewCount > current.viewCount) ? prev : current
    ) : null
  };
};
