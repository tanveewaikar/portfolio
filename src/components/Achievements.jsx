
function Achievements() {
  const achievements = [
    {
      title: "Gold Medal",
      category: "Sports Achievement",
      description:
        "Awarded a Gold Medal for performance in the college sports festival.",
      icon: "🏅",
    },
    {
      title: "Technothon Achievement",
      category: "Technical Achievement",
      description:
        "Participated in technical events and achieved recognition.",
      icon: "🏆",
    },
    {
      title: "WDC Appreciation Award",
      category: "Leadership & Contribution",
      description:
        "Recognized for contributions and involvement in college activities.",
      icon: "🌟",
    },
    {
      title: "WDC Head",
      category: "Leadership Experience",
      description:
        "Led the Women's Development Cell team and participated in organizing college activities.",
      icon: "👩‍💼",
    },
  ];

  return (
    <section id="achievements" className="achievements-section">
      <div className="container">
        <div className="section-heading text-center">
          <p>MILESTONES & RECOGNITION</p>
          <h2>My <span>Achievements</span></h2>
        </div>

        <div className="row g-4">
          {achievements.map((item) => (
            <div className="col-md-6" key={item.title}>
              <div className="achievement-card">
                <div className="achievement-icon">
                  {item.icon}
                </div>

                <div>
                  <span className="achievement-category">
                    {item.category}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
