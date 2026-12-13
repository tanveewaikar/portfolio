
function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center min-vh-100">

          {/* Left Side - Introduction */}
          <div className="col-lg-7">
            <p className="hero-greeting">
              HELLO, WELCOME TO MY PORTFOLIO
            </p>

            <h1>
              Hi, I'm <span>Tanvee Waikar</span>
            </h1>

            <h2>Full Stack Developer</h2>

            <p className="hero-description">
              I am an Information Technology graduate passionate
              about building responsive web applications and
              practical software solutions using React, JavaScript,
              Python, and modern database technologies.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View My Projects
              </a>

              <a
                href="/Tanvee_Waikar_Resume.pdf"
                className="btn btn-outline-light"
                download
              >
                Download Resume
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/tanveewaikar"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/tanvee-waikar-a32613369/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://www.naukri.com/mnjuser/profile?id=&altresid"
                target="_blank"
                rel="noreferrer"
              >
                Naukri
              </a>
            </div>
          </div>

          {/* Right Side - Profile Picture */}
          <div className="col-lg-5 text-center">
            <div className="hero-image-wrapper">
              <img
                src="/images/profile.png"
                alt="Tanvee Waikar - Full Stack Developer"
                className="hero-profile-image"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
