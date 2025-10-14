import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("slide-up");
          } else {
            entry.target.classList.remove("slide-up");
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    const elements = document.querySelectorAll(".hero-content, .feature-item");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <h1>Enhance Your Future With EduVista</h1>
          <p>
            Empowering students with expert guidance to study abroad at top
            universities worldwide.
          </p>
          <div>
            <Link to="/blog">
              <button type="button">
                <span></span>Learn More
              </button>
            </Link>
            <Link to="/countries">
              <button type="button">
                <span></span>Visit Countries
              </button>
            </Link>
          </div>
        </div>
      </section>

     <section className="features">
  <h2>Why Study Abroad?</h2>

  <div className="feature-item">
    <h3>Explore new Cultures</h3>
    <p>Immerse yourself in diverse traditions and experiences.</p>
  </div>

  <div className="feature-item">
    <h3>Gain world-class education</h3>
    <p>Study at top-ranked universities with expert faculty.</p>
  </div>

  <div className="feature-item">
    <h3>Open new opportunities</h3>
    <p>Unlock new career prospects and global networking.</p>
  </div>

  <div className="feature-item">
    <h3>Compare Top Universities</h3>
    <p>View and compare universities by ranking, tuition, scholarships, and courses.</p>
  </div>

  <div className="feature-item">
    <h3>Stay Updated with Deadlines</h3>
    <p>Access the latest admission deadlines, visa info, and document requirements in one place.</p>
  </div>
</section>


      <section className="contact-buttons">
        <h1 className="line">
          Take the first step towards your future. <br /> <br />
          <b>Contact us today!</b>
        </h1>
        <div className="button-group">
          <a
            href="https://wa.me/923034144824"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="whatsapp-button">
              <i className="fab fa-whatsapp"></i> WhatsApp
            </button>
          </a>
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="facebook-button">
              <i className="fab fa-facebook"></i> Facebook
            </button>
          </a>
          <a href="tel:03030000000">
            <button className="call-button">
              <i className="fas fa-phone"></i> Call
            </button>
          </a>
        </div>
      </section>

      <section className="cta">
        <h2>Start Your Journey</h2>
        <p>
          Sign up now and explore the best study abroad opportunities. Find the
          perfect university for your future!
        </p>

        <a href="/signup">
          <button className="signup-button">
            <i className="fas fa-user-plus"></i> Sign Up Now
          </button>
        </a>
      </section>
    </div>
  );
};

export default Home;
