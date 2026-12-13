
function Experience() {
  const experiences = [
    {
      role: "Web Development Intern",
      company: "Oasis Infobyte",
      location: "Work from Home",
      duration: "Feb 2026 – Mar 2026",
      description:
        "Worked on full-stack web application development using React.js and the MERN stack.",
      responsibilities: [
        "Developed reusable frontend components using React.js.",
        "Worked with MongoDB, Express.js, React.js and Node.js.",
        "Integrated REST APIs and implemented JWT authentication.",
        "Worked with protected routes, testing and debugging.",
      ],
    },
    {
      role: "Full Stack Development Trainee",
      company: "NetTech India",
      location: "Mumbai",
      duration: "Feb 2025 – Nov 2026",
      description:
        "Completed practical training in frontend development, programming and database management.",
      responsibilities: [
        "Learned HTML5 and CSS3 for responsive web development.",
        "Practiced JavaScript and React.js for dynamic user interfaces.",
        "Developed programming and problem-solving skills using Python.",
        "Practiced SQL queries and database management.",
      ],
    },
    {
      role: "Web Development Intern",
      company: "CodSoft",
      location: "Work from Home",
      duration: "Jun 2025 – Jul 2025",
      description:
        "Completed a frontend web development internship using HTML, CSS, JavaScript and Bootstrap.",
      responsibilities: [
        "Developed multiple frontend projects.",
        "Created responsive web pages and user-friendly interfaces.",
        "Implemented form handling, DOM manipulation and event handling.",
        "Applied responsive design principles.",
      ],
    },
    {
      role: "Web Development Trainee (Industrial Training)",
      company: "TechDenovo Pvt. Ltd.",
      location: "Pune",
      duration: "Jun 2022 – Aug 2022",
      description:
        "Completed on-site industrial training with practical exposure to web application development.",
      responsibilities: [
        "Collaborated with a team on a Student Management System.",
        "Participated in developing web application features.",
        "Worked on assigned project tasks with team members.",
        "Gained exposure to teamwork and software development workflows.",
      ],
    },
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-heading text-center">
          <p>MY PROFESSIONAL JOURNEY</p>
          <h2>Work <span>Experience</span></h2>
        </div>

        <div className="experience-list">
          {experiences.map((item, index) => (
            <div className="experience-card" key={item.company}>
              <div className="experience-number">
                0{index + 1}
              </div>

              <div className="experience-content">
                <div className="experience-header">
                  <div>
                    <h3>{item.role}</h3>
                    <h4>{item.company}</h4>
                  </div>

                  <span className="experience-duration">
                    {item.duration}
                  </span>
                </div>

                <p className="experience-location">
                  {item.location}
                </p>

                <p className="experience-description">
                  {item.description}
                </p>

                <ul>
                  {item.responsibilities.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
