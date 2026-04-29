import React from 'react';
import '../../styles/Navbar/ServicesDropdown.css';

import Webdevelopment from '../../assets/images/Webdevelopment.png';
import Devops from '../../assets/images/Devops.png';
import Softwaretesting from '../../assets/images/Softwaretesting.png';
import Aidatascience from '../../assets/images/Aidatascience.png';
import Cybersecurity from '../../assets/images/Cybersecurity.png'; 
import SAP_NEW from '../../assets/images/SAP_NEW.png';
import Medical_Coding from '../../assets/images/Medical_Coding.png';
import US_Mortgage from '../../assets/images/US_Mortgage.png';
import UK_Mortgage from '../../assets/images/UK_Mortgage.png';

import servicesData from '../../servicesData.json';

const imageMap = {
  Devops,
  Webdevelopment,
  Softwaretesting,
  Aidatascience,
  Cybersecurity,
  SAP_NEW,
  Medical_Coding,
  US_Mortgage,
  UK_Mortgage
};

function ServicesSection() {
  return (
    <section className="services-dropdown">
      <h2 className="section-title">Our Services</h2>

      <p className="section-desc">
At DIDeccanIndia, we go beyond delivering technology services — we build intelligent, scalable solutions that empower businesses to thrive in a rapidly evolving digital landscape. Our expertise spans across modern web development, cloud and DevOps, AI-driven data science, cybersecurity, enterprise solutions like SAP, and specialized domains including medical coding and mortgage services.      </p>

      <div className="services-list">
        {servicesData.map((service, index) => (
          <div key={service.id} className="service-item">

            <div className="service-image">
              <img src={imageMap[service.image]} alt={service.title} />
            </div>

            <div className="service-content">
              <h3>{service.title}</h3>

              {service.description && <p>{service.description}</p>}

              <div className="points">
                {service.points.map((p, i) => (
                  <p key={i}>
                    {p.title && <strong>{p.title}: </strong>}
                    {p.text}
                  </p>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesSection;