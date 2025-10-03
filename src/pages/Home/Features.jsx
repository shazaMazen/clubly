import React from "react";
import "./Features.css";

const Features = () => {
  const features = [
    {
      icon: "🏋️",
      title: "Modern Facilities",
      description: "State-of-the-art gyms, pools, and courts for every sport."
    },
    {
      icon: "🤖",
      title: "AI-Powered Coaching",
      description: "Personalized training plans and recommendations with AI."
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Family Friendly",
      description: "Activities and safe spaces designed for kids and families."
    },
    {
      icon: "🛡️",
      title: "100% Safety",
      description: "Comprehensive child safety and secure facilities."
    }
  ];

  return (
    <section className="features">
      <h2 className="features-title">powerful feature for Modern Fitness</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <span className="feature-icon">{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
