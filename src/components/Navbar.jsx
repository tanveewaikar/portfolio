
function Navbar() {
  const navItems = [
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
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 fixed-top">
      <a className="navbar-brand fw-bold" href="#home">
        Tanvee<span className="text-primary">.</span>
      </a>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto text-center">
          {navItems.map(([label, id]) => (
            <li className="nav-item" key={id}>
              <a className="nav-link" href={`#${id}`}>
                {label}
              </a>
            </li>
          ))}

          <li className="nav-item">
            <a
              className="nav-link"
              href="/Tanvee_Waikar_Resume.pdf"
              download
            >
              Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
