import React from "react";
import "../../styles/Navbar/AboutPanel.css";
import { Users, Award, Cpu, Globe} from "react-feather";
import { useNavigate } from "react-router-dom"; 


function AboutPanel() {
  const navigate = useNavigate();
  return (
    <div className="body">
    <div className="about-container">
     
      <div className="section intro-section">
        <h2 className="heading">About <span>DIDeccanIndia</span></h2>
        <p>
          DIDeccanIndia is a rapidly growing product-based technology company
          headquartered in Andhra Pradesh, India. Founded with the vision to
          drive technological innovation while promoting local talent, we are
          committed to building products that create tangible value for our
          users and the broader community.
        </p>
        <p>
          Our mission goes beyond business growth—we aim to foster a culture of
          innovation, encourage entrepreneurship, and contribute to a
          self-reliant India by promoting homegrown technologies.
        </p>
      </div>

  
      <div className="section values-section">
        <h2 className="heading"><Award size={28} /> Our Values</h2>
        <ul className="list">
          <li><strong>Innovation:</strong> Constantly exploring new ideas and technologies.</li>
          <li><strong>Community Focus:</strong> Designing products that empower students, professionals, and businesses.</li>
          <li><strong>Quality & Reliability:</strong> Delivering high-standard digital solutions our customers can trust.</li>
          <li><strong>Sustainability:</strong> Building solutions with a positive impact on society and the environment.</li>
        </ul>
      </div>

      
      <div className="section services-section">
        <h2 className="heading"><Cpu size={28} /> What We Do</h2>
        <div className="cards">
          <div className="card">
            <h3>Educational Technology</h3>
            <p>Tools and platforms that enhance learning experiences for students and educators.</p>
          </div>
          <div className="card">
            <h3>Business Solutions</h3>
            <p>Scalable digital solutions that streamline operations and drive business growth.</p>
          </div>
          <div className="card">
            <h3>AI & Data Science</h3>
            <p>Leveraging artificial intelligence and data analytics for smarter insights.</p>
          </div>
          <div className="card">
            <h3>Software Development</h3>
            <p>Custom applications and software products tailored to client needs.</p>
          </div>
        </div>
      </div>

     
      <div className="section vision-section">
        <h2 className="heading"><Globe size={28} /> Our Vision</h2>
        <p>
          We envision a future where Indian technology products are recognized
          globally for their innovation, reliability, and societal impact.
          Through our work, we inspire students, entrepreneurs, and
          professionals to believe in the power of Indian innovation.
        </p>
      </div>

      {/* Join Us */}
      <div className="section join-section">
        <h2 className="heading"><Users size={28} /> Join Us on Our Journey</h2>
        <p>
          Whether you are a student, professional, or a business, DIDeccanIndia
          is committed to helping you achieve more with technology. Together,
          we can build a self-reliant and digitally empowered India.
        </p>
        <button className="cta-btn" onClick={() => navigate("/contact")}>Get in Touch</button>
      </div>
    </div>
    </div>
  );
}

export default AboutPanel;