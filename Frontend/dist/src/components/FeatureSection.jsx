import React from "react";
import "../styles/FeatureSection.css";
// import { BookOpen, Grid, Monitor, Tablet, Star, PenTool } from "react-feather";
import { Cpu, CheckCircle, Shield, Users, Share2, TrendingUp } from "react-feather";

const features = [
  {
    icon: <Cpu size={32} className="icon-innovation" />,
    title: "Innovation",
    description: [
      "We believe progress starts with fresh ideas. By embracing creativity and technology, we design solutions that anticipate future challenges and open new opportunities for growth. Innovation keeps us ahead and helps our clients stay competitive in a fast-changing world.",
    
     
     
    ]
  },
  {
    icon: <CheckCircle size={32} className="icon-quality" />,
    title: "Quality",
    description: [
      "Excellence is at the heart of everything we deliver. From strategy to execution, we ensure that every product, service, and interaction meets the highest standards. Quality isn’t just a goal—it’s a promise to our clients and partners.",
      
     
      
    ]
  },
  {
    icon: <Shield size={32} className="icon-integrity" />,
    title: "Integrity",
    description: [
      "Trust is the foundation of strong relationships. We operate with honesty, transparency, and accountability in every decision we make. Integrity means doing the right thing, even when no one is watching, ensuring long-term partnerships.",
     
     
    ]
  },
  {
    icon: <Users size={32} className="icon-customer" />,
    title: "Customer Focus",
    description: [
      "We believe teamwork drives better outcomes. By fostering a culture of openness, respect, and shared responsibility, we create strong partnerships both within our organization and with our clients. Together, we achieve more.",
     
      
     
    ]
  },
  {
    icon: <Share2 size={32} className="icon-collaboration" />,
    title: "Collaboration",
    description: [
      "We believe teamwork drives better outcomes. By fostering a culture of openness, respect, and shared responsibility, we create strong partnerships both within our organization and with our clients. Together, we achieve more.",
    
     
    ]
  },
  {
    icon: <TrendingUp size={32} className="icon-growth" />,
    title: "Growth",
    description: [
      "We are committed to growth—of our people, our company, and our clients. By nurturing talent, encouraging learning, and embracing opportunities, we build sustainable success and long-term value for everyone connected to us.",
      
    ]
  }
];

const FeatureSection = () => {
  return (
    <div className="features-section" id="about">
      <h2 className="section-title">Building Blocks for a Bright Future!</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;
