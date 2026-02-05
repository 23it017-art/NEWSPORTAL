import "../styles/BreakingNews.css";

function BreakingNews() {
  const newsList = [
    {
      id: 1,
      title: "Tech Company Launches New Product",
      content: "A major tech company unveiled an innovative product that could change the market trend.",
      source: "Tech World",
      time: "3h",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
    },
    {
      id: 2,
      title: "Government Announces New Policy",
      content: "The government introduced a financial support scheme to improve public welfare.",
      source: "Daily News",
      time: "1h",
      image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620"
    },
    {
      id: 3,
      title: "Stock Market Reaches Record High",
      content: "Markets surged today with investors gaining confidence due to strong economic signals.",
      source: "Market Watch",
      time: "2h",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3"
    },
    {
      id: 4,
      title: "Heavy Rain Alert Issued",
      content: "Weather officials warned of heavy rainfall across multiple districts in the next 48 hours.",
      source: "Weather Dept",
      time: "30m",
      image: "https://images.unsplash.com/photo-1501696461415-6bd6660c6742"
    },
    {
      id: 5,
      title: "New Electric Car Released",
      content: "An automobile company revealed its latest electric car with improved battery life and smart features.",
      source: "Auto India",
      time: "5h",
      image: "https://images.unsplash.com/photo-1549924231-f129b911e442"
    },
    {
      id: 6,
      title: "Cricket Team Wins Series",
      content: "The national cricket team secured a thrilling series victory in the final match.",
      source: "Sports Live",
      time: "4h",
      image: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d"
    }
  ];

  return (
    <div className="breakingkrish">
      <h2 className="section">📰 Breaking News</h2>
      <div className="news4">
        {newsList.map((item) => (
          <div key={item.id} className="news-card">
            <div className="image">
              <img src={item.image} alt={item.title} />
              <span className="badge">Breaking News</span>
            </div>

            <div className="news1">
              <p className="news2">{item.source} • {item.time}</p>
              <h3>{item.title}</h3>
              <p className="news3">{item.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BreakingNews;
