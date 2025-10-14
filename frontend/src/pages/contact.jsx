import React from "react";
import "../styles/contact.css";

const Contact = () => {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
          <p>Get in touch with EduVista for personalized study abroad guidance.</p>
        </div>
      </section>

      <section className="contact-info">
        <div className="contact-container">
          <div className="contact-details">
            <h2>Reach Out to Us</h2>
            <p>We are here to help you every step of the way.</p>
            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <div>
                <h3>Email</h3>
                <p>info@eduvista.com</p>
              </div>
            </div>
            <div className="contact-item">
              <i className="fas fa-phone"></i>
              <div>
                <h3>Phone</h3>
                <p>+92 303 000 0000</p>
              </div>
            </div>
            <div className="contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <h3>Address</h3>
                <p>123 Education Street, Lahore, Pakistan</p>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <h2>Send us a Message</h2>
            <form>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <input type="text" placeholder="Subject" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" rows="5" required></textarea>
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      <section className="contact-buttons">
        <h1 className="line">
          Quick Contact Options <br /> <br />
          <b>Choose your preferred way to reach us!</b>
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
    </div>
  );
};

export default Contact;
