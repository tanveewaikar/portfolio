
function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-heading text-center">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <h3>Passionate About Building Software</h3>

            <p>
              I am an Information Technology graduate passionate
              about software development and building practical,
              user-friendly applications.
            </p>

            <p>
              I have hands-on experience developing full-stack
              web applications using the MERN stack and desktop
              applications using Python, CustomTkinter, and MySQL.
            </p>

            <p>
              I have worked on projects involving REST API
              integration, database management, authentication,
              inventory management, and responsive user interfaces.
            </p>

            <p>
              I enjoy learning new technologies, solving
              programming problems, and continuously improving
              my development skills.
            </p>
          </div>

          <div className="col-lg-5">
            <div className="about-info-card">
              <div className="info-item">
                <span>Education</span>
                <h5>B.E. Information Technology</h5>
              </div>

              <div className="info-item">
                <span>Location</span>
                <h5>Pune, Maharashtra, India</h5>
              </div>

              <div className="info-item">
                <span>Specialization</span>
                <h5>Full Stack Development</h5>
              </div>

              <div className="info-item">
                <span>Career Goal</span>
                <h5>Junior Software Developer</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
