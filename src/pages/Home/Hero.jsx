import React from 'react'
import './Hero.css'
// import './Features.jsx'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* Left Side - Text Content */}
        <div className="hero-text">
          <h1>
            Your Family's <span className="highlight">Fitness Journey</span>{" "}
            <br />
            Starts Here
          </h1>
          <p>
            Modern sports club management with AI-powered recommendations,
            family-friendly facilities, and comprehensive child safety features.
            Join thousands of happy families.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">start your journey</button>
            <button className="btn-secondary">watch Demo</button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="icon">👥</span>
              <h3>5k+</h3>
              <p>Activity Members</p>
            </div>
            <div className="stat">
              <span className="icon">🏆</span>
              <h3>50+</h3>
              <p>Activity</p>
            </div>
            <div className="stat">
              <span className="icon">🛡️</span>
              <h3>100%</h3>
              <p>Child Safety</p>
            </div>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="hero-image">
          <img
            src="../../assets/images/360_F_324054160_xWvtiZJ9wezSaMwXoV5h260p4rVw27cp.jpg"
            alt="Family Fitness"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero