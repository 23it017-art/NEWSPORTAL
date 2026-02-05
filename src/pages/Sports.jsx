import "../styles/BreakingNews.css";

function Sports() {
  const newsList = [
    {
      id: 1,
      title: "India Wins Thrilling Cricket Match",
      content: "India secured a dramatic victory in the final over after a stunning performance from the captain.",
      source: "Sports Live",
      time: "1h",
      image: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d" 
    },

    {
      id: 2,
      title: "Olympic Gold for Young Athlete",
      content: "A young athlete brought home gold after setting a new Olympic record in athletics.",
      source: "Olympic News",
      time: "3h",
      image: "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf" 
    },
    {
      id: 3,
      title: "Tennis Star Wins Grand Slam",
      content: "The top-ranked tennis player claimed another Grand Slam title in a thrilling final match.",
      source: "Tennis World",
      time: "4h",
      image: "https://images.unsplash.com/photo-1517649763962-0c623066013b" 
    },
    
    {
      id: 4,
      title: "Formula 1 Race Ends in Surprise Win",
      content: "An unexpected driver took first place after a dramatic final lap in the F1 race.",
      source: "Racing News",
      time: "6h",
      image: "https://images.unsplash.com/photo-1502877338535-766e1452684a" 
    },
    {
    id: 5,
    title: "Virat Kohli Smashes Match-Winning Century",
    content: "Virat Kohli delivered a stunning century under pressure, leading India to a thrilling victory in the final over of the ODI match.",
    source: "Cricket News",
    time: "2h",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e"
  },
  {
    id: 7,
    title: "Last-Ball Six Seals Dramatic T20 Win",
    content: "The crowd erupted as a massive six on the final ball secured a dramatic T20 victory in a high-scoring encounter.",
    source: "T20 Updates",
    time: "5h",
    image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d"
  },
];
  return (
    <div className="breakingkrish">
      <h2 className="section"> Sports News</h2>

      <div className="news4">
        {newsList.map((item) => (
          <div key={item.id} className="news-card">
            <div className="image">
              <img src={item.image} alt={item.title} />
              <span className="badge">Sports</span>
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

export default Sports;
