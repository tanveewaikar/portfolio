
function Education() {
  const educationDetails = [
    {
      degree: "Bachelor of Engineering (B.E.)",
      field: "Information Technology",
      college: "Vasant Dada Patil Pratishthan College of Engineering",
      location: "Sion, Mumbai",
      score: "CGPA: 8.14",
    },
    {
      degree: "Diploma",
      field: "Computer Engineering",
      college: "Navsahyadri Institute of Technology",
      location: "Pune",
      duration: "Percentage: 82.17",
    },
  ];

  return (
    <section id="education" className="education-section">
      <div className="container">
        <div className="section-heading text-center">
          <p>MY ACADEMIC BACKGROUND</p>
          <h2>My <span>Education</span></h2>
        </div>

        <div className="education-list">
          {educationDetails.map((item, index) => (
            <div className="education-card" key={item.degree}>
              <div className="education-number">
                0{index + 1}
              </div>

              <div className="education-content">
                <h3>{item.degree}</h3>
                <h4>{item.field}</h4>
                <h5>{item.college}</h5>

                <p>{item.location}</p>

                {item.score && <span>{item.score}</span>}
                {item.duration && <span>{item.duration}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
