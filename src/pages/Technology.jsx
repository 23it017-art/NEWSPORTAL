import "../styles/BreakingNews.css";

function Technology() {
  const newsList = [
    {
      id: 1,
      title: "AI Tool Changes Software Industry",
      content: "A new AI-powered coding assistant is helping developers build applications faster and with fewer errors.",
      source: "Tech World",
      time: "2h",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995" 
    },
    {
      id: 2,
      title: "New Smartphone with AI Camera",
      content: "A leading brand launched a smartphone featuring an advanced AI camera and long-lasting battery.",
      source: "Gadget News",
      time: "1h",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" 
    },
    {
      id: 3,
      title: "Cyber Security Alert Issued",
      content: "Experts warn users about increasing phishing attacks targeting email and social media accounts.",
      source: "Cyber Daily",
      time: "30m",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b" 
    },
    {
      id: 4,
      title: "Electric Cars Powered by New Battery Tech",
      content: "Scientists developed a battery that charges in 10 minutes and increases electric vehicle range.",
      source: "Auto Tech",
      time: "3h",
      image: "https://images.unsplash.com/photo-1549924231-f129b911e442" 
    },
    {
      id: 5,
      title: "Major Update Released for Popular OS",
      content: "The latest OS update includes improved security, faster performance, and new AI features.",
      source: "Software Times",
      time: "5h",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
    },
    {
      id: 6,
      title: "Robots Used in Hospitals",
      content: "Hospitals are now using robots to assist doctors in surgeries and patient care.",
      source: "Health Tech",
      time: "4h",
      image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0" 
    },
    {
      id: 7,
      title: "Space Tech Startup Launches Satellite",
      content: "A private company launched a satellite to improve global internet connectivity.",
      source: "Space News",
      time: "6h",
      image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa" 
    },
    {
      id: 8,
      title: "Virtual Reality in Education",
      content: "Schools are adopting VR technology to make learning more interactive and engaging.",
      source: "EdTech",
      time: "2h",
      image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620" 
    }
  ];

  return (
    <div className="breakingkrish">
      <h2 className="section"> Technology News</h2>

      <div className="news4">
        {newsList.map((item) => (
          <div key={item.id} className="news-card">
            <div className="image">
              <img src={item.image} alt={item.title} />
              <span className="badge">Tech News</span>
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

export default Technology;
