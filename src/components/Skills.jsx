
function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap"],
    },
    {
      title: "Backend Development",
      skills: ["Python","Node.js", "Express.js", "REST APIs"],
    },
    {
      title: "Database Management",
      skills: ["MySQL", "MongoDB", "SQL"],
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Postman"],
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-heading text-center">
          <p>MY TECHNICAL EXPERTISE</p>
          <h2>My <span>Skills</span></h2>
        </div>

        <div className="row g-4">
          {skillCategories.map((category) => (
            <div className="col-md-6" key={category.title}>
              <div className="skill-card">
                <h3>{category.title}</h3>

                <div className="skill-list">
                  {category.skills.map((skill) => (
                    <span className="skill-badge" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
