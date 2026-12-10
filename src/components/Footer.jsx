
function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    ["Home", "home"],
    ["About", "about"],
    ["Skills", "skills"],
    ["Projects", "projects"],
    ["Experience", "experience"],
    ["Education", "education"],
    ["Achievements", "achievements"],
    ["Contact", "contact"],
  ];

  return (
    <footer className="footer-section">
      <div className="container">

        <div className="footer-content">
          <div className="footer-brand">
            <h3>
              Tanvee<span>.</span>
            </h3>
            <p>Full Stack Developer</p>
            <p>
              Building responsive applications and practical
              software solutions.
            </p>
          </div>

          <div className="footer-navigation">
            <h4>Quick Links</h4>
            <div className="footer-links">
              {footerLinks.map(([label, id]) => (
                <a href={`#${id}`} key={id}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-socials">
            <h4>Connect With Me</h4>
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
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Tanvee Waikar. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
