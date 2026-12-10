
import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    const form = e.target;

    const templateParams = {
      from_name: form.from_name.value,
      from_email: form.from_email.value,
      subject: form.subject.value,
      message: form.message.value,
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Email sending failed:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-heading text-center">
          <p>LET'S CONNECT</p>
          <h2>Contact <span>Me</span></h2>
        </div>

        <div className="row g-5">
          {/* Contact Information */}
          <div className="col-lg-5">
            <h3>Let's Work Together</h3>

            <p className="contact-description">
              I'm open to junior developer opportunities,
              collaborations, and professional connections.
              Feel free to get in touch!
            </p>

            <div className="contact-info">
              <div className="contact-item">
                <span>Email</span>
                <a href="mailto:tanveewaikar1311@gmail.com">
                  tanveewaikar1311@gmail.com
                </a>
              </div>

              <div className="contact-item">
                <span>LinkedIn</span>
                <a
                  href="https://www.linkedin.com/in/tanvee-waikar-a32613369/"
                  target="_blank"
                  rel="noreferrer"
                >
                  View LinkedIn Profile
                </a>
              </div>

              <div className="contact-item">
                <span>Naukri</span>
                <a
                  href="https://www.naukri.com/mnjuser/profile?id=&altresid"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Naukri Profile
                </a>
              </div>

              <div className="contact-item">
                <span>GitHub</span>
                <a
                  href="https://github.com/tanveewaikar"
                  target="_blank"
                  rel="noreferrer"
                >
                  View GitHub Profile
                </a>
              </div>

              <div className="contact-item">
                <span>Location</span>
                <p>Pune, Maharashtra, India</p>
              </div>
            </div>
          </div>

          {/* Functional Contact Form */}
          <div className="col-lg-7">
            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <div className="row g-3">
                <div className="col-md-6">
                  <input
                    type="text"
                    name="from_name"
                    className="form-control"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="email"
                    name="from_email"
                    className="form-control"
                    placeholder="Your Email"
                    required
                  />
                </div>

                <div className="col-12">
                  <input
                    type="text"
                    name="subject"
                    className="form-control"
                    placeholder="Subject"
                    required
                  />
                </div>

                <div className="col-12">
                  <textarea
                    name="message"
                    className="form-control"
                    rows="5"
                    placeholder="Your Message"
                    required
                  ></textarea>
                </div>

                <div className="col-12">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>

                  {status === "success" && (
                    <p className="contact-success">
                      Message sent successfully! Thank you for contacting me.
                    </p>
                  )}

                  {status === "error" && (
                    <p className="contact-error">
                      Unable to send your message. Please try again.
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
