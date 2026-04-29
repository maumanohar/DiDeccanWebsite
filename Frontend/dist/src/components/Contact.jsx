
import React from "react";
import "../styles/Contact.css";
import { Mail, Phone } from "react-feather";
import { FaLinkedinIn, FaFacebookF, FaInstagram} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact-section">

      <div className="contact-grid">

        {/* Talk to us */}
        <div className="contact-col">
          <h3>Talk to us</h3>

          <h2 className="highlight">
          Welcome to DI Deccan Software Technologies Pvt Ltd
          </h2>
        </div>

        {/* Contacts */}
        <div className="contact-col">
  <h3>Contacts</h3>

  <a href="mailto:hr@dideccanindia.com" className="contact-link">
    <Mail size={16} /> hr@dideccanindia.com
  </a>

  <a href="mailto:business@dideccanindia.com" className="contact-link">
    <Mail size={16} /> business@dideccanindia.com
  </a>

  <a href="tel:7981559252" className="contact-link">
    <Phone size={16} /> 7981559252
  </a>
</div>

      <div className="contact-col">
  <h3>Our Branches</h3>

  <p>
    <a
      href="https://maps.app.goo.gl/Ck5BcdLLZoVY5SueA"
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}
    >
      Tirupati
    </a>
  </p>
  <p>Banglore</p>
</div>

               
     <div className="contact-col">
              <h3>Follow us</h3>

              <a
                href="https://www.linkedin.com/company/dideccan-india-software-technologies-pvt-ltd/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <FaLinkedinIn /> linkedin
              </a>

              <a
                href="https://www.facebook.com/people/DIDeccanIndia/61579760649607/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <FaFacebookF /> facebook
              </a>

              <a
                href="https://www.instagram.com/dideccanindia?igsh=N3F2bXVkeGNiZGEw"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <FaInstagram /> instagram
              </a>
            </div>

    </div>

    </section>
  );
}

export default Contact;
