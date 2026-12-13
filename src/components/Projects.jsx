
function Projects() {
  const billingImages = [
    {
      src: "/images/billing-erp/ai-assistant.png",
      alt: "AI Business Assistant",
    },
    {
      src: "/images/billing-erp/customers.png",
      alt: "Customer Management",
    },
    {
      src: "/images/billing-erp/products.png",
      alt: "Product Management",
    },
    {
      src: "/images/billing-erp/stock.png",
      alt: "Stock Management",
    },
    {
      src: "/images/billing-erp/billing.png",
      alt: "Billing and Invoice",
    },
    {
      src: "/images/billing-erp/reports.png",
      alt: "Reports and Analytics",
    },
  ];

  // Life Receipt project screenshots
  const lifeReceiptImages = [
    {
      src: "/images/life-receipt/home-page.png",
      alt: "Life Receipt Home Page",
    },
    {
      src: "/images/life-receipt/add-activity.png",
      alt: "Add Daily Activity",
    },
    {
      src: "/images/life-receipt/logged-activities.png",
      alt: "Logged Activities",
    },
    {
      src: "/images/life-receipt/productivity-profile.png",
      alt: "Productivity Profile",
    },
    {
      src: "/images/life-receipt/activity-analysis.png",
      alt: "Activity Analysis",
    },
    {
      src: "/images/life-receipt/analytics-charts.png",
      alt: "Analytics Charts",
    },
    {
      src: "/images/life-receipt/generated-receipt.png",
      alt: "Generated Life Receipt PDF",
    },
    {
      src: "/images/life-receipt/features.png",
      alt: "Life Receipt Features",
    },
    {
      src: "/images/life-receipt/contact-page.png",
      alt: "Life Receipt Contact Page",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-heading text-center">
          <p>MY RECENT WORK</p>
          <h2>
            Featured <span>Projects</span>
          </h2>
        </div>

        <div className="row g-4">

          {/* Billing ERP System */}
          <div className="col-lg-6">
            <div className="project-card">
              <div
                id="billingCarousel"
                className="carousel slide"
                data-bs-ride="carousel"
              >
                <div className="carousel-inner">
                  {billingImages.map((image, index) => (
                    <div
                      className={`carousel-item ${
                        index === 0 ? "active" : ""
                      }`}
                      key={image.src}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="d-block w-100 project-img"
                      />
                    </div>
                  ))}
                </div>

                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#billingCarousel"
                  data-bs-slide="prev"
                >
                  <span className="carousel-control-prev-icon"></span>
                </button>

                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#billingCarousel"
                  data-bs-slide="next"
                >
                  <span className="carousel-control-next-icon"></span>
                </button>
              </div>

              <div className="project-content">
                <h3>Billing ERP System</h3>

                <p>
                  A desktop-based billing and inventory management
                  application with customer, product, supplier,
                  purchase, invoice, stock and reporting modules.
                  It also includes an AI-powered business assistant.
                </p>

                <div className="project-tech">
                  <span>Python</span>
                  <span>CustomTkinter</span>
                  <span>MySQL</span>
                  <span>ReportLab</span>
                  <span>Google Gemini API</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://github.com/tanveewaikar/billing-erp-system"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Pizza Craft */}
          <div className="col-lg-6">
            <div className="project-card">
              <div
                id="pizzaCarousel"
                className="carousel slide"
                data-bs-ride="carousel"
              >
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <img
                      src="/images/pizza-one.png"
                      className="d-block w-100 project-img"
                      alt="Pizza Craft screenshot 1"
                    />
                  </div>

                  <div className="carousel-item">
                    <img
                      src="/images/pizza-two.png"
                      className="d-block w-100 project-img"
                      alt="Pizza Craft screenshot 2"
                    />
                  </div>

                  <div className="carousel-item">
                    <img
                      src="/images/pizza-three.png"
                      className="d-block w-100 project-img"
                      alt="Pizza Craft screenshot 3"
                    />
                  </div>

                  <div className="carousel-item">
                    <img
                      src="/images/pizza-four.png"
                      className="d-block w-100 project-img"
                      alt="Pizza Craft screenshot 4"
                    />
                  </div>
                </div>

                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#pizzaCarousel"
                  data-bs-slide="prev"
                >
                  <span className="carousel-control-prev-icon"></span>
                </button>

                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#pizzaCarousel"
                  data-bs-slide="next"
                >
                  <span className="carousel-control-next-icon"></span>
                </button>
              </div>

              <div className="project-content">
                <h3>Pizza Craft</h3>

                <p>
                  A MERN stack pizza customization application
                  featuring authentication, admin dashboard,
                  inventory management and online ordering.
                </p>

                <div className="project-tech">
                  <span>MongoDB</span>
                  <span>Express.js</span>
                  <span>React.js</span>
                  <span>Node.js</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://pizza-craft-sigma.vercel.app/pizza"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                  </a>

                  <a
                    href="https://github.com/tanveewaikar/OIBSIP"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Life Receipts */}
          <div className="col-lg-6">
            <div className="project-card">
              <div
                id="lifeReceiptCarousel"
                className="carousel slide"
                data-bs-ride="carousel"
              >
                <div className="carousel-inner">
                  {lifeReceiptImages.map((image, index) => (
                    <div
                      className={`carousel-item ${
                        index === 0 ? "active" : ""
                      }`}
                      key={image.src}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="d-block w-100 project-img"
                      />
                    </div>
                  ))}
                </div>

                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#lifeReceiptCarousel"
                  data-bs-slide="prev"
                >
                  <span className="carousel-control-prev-icon"></span>
                </button>

                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#lifeReceiptCarousel"
                  data-bs-slide="next"
                >
                  <span className="carousel-control-next-icon"></span>
                </button>
              </div>

              <div className="project-content">
                <h3>Life Receipts</h3>

                <p>
                  A personal time analytics application developed
                  as a final-year project to track daily productivity
                  and generate PDF receipts.
                </p>

                <div className="project-tech">
                  <span>Python</span>
                  <span>Flask</span>
                  <span>SQLite</span>
                  <span>ReportLab</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://life-receipt-backend.onrender.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                  </a>

                  <a
                    href="https://github.com/siddhiii07/Life-Receipt"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* TextUtils */}
          <div className="col-lg-6">
            <div className="project-card">
              <div className="project-image">
                <img
                  src="/images/textutils.png"
                  className="project-img"
                  alt="TextUtils"
                />
              </div>

              <div className="project-content">
                <h3>TextUtils</h3>

                <p>
                  A React-based text utility application that
                  provides uppercase, lowercase, word count
                  and other text manipulation features.
                </p>

                <div className="project-tech">
                  <span>React.js</span>
                  <span>JavaScript</span>
                  <span>Bootstrap</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://tanveewaikar.github.io/textutils/#/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                  </a>

                  <a
                    href="https://github.com/tanveewaikar/textutils"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;
