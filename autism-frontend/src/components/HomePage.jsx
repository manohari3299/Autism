import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();
  const featuresRef = useRef(null);

  const scrollToFeatures = () => {
    if (featuresRef.current) {
      featuresRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="home-page full-height">
      <div className="welcome-hero">
        <div className="hero-content">
          <h1 className="welcome-title">
            <span className="welcome-text">Welcome to</span>
            <br />
            <span className="app-name">Autism Support Hub</span>
          </h1>
          <p className="welcome-subtitle">
            A safe and supportive space designed with care for individuals with autism and their families
          </p>
          <div className="hero-buttons">
            <button className="cta-button primary" onClick={scrollToFeatures}>Get Started</button>
            <button className="cta-button secondary" onClick={() => navigate("/face-prediction")}>Learn More</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-elements">
            <div className="float-item">🧩</div>
            <div className="float-item">💙</div>
            <div className="float-item">🌟</div>
            <div className="float-item">🤝</div>
          </div>
        </div>
      </div>

      <div className="features-section" ref={featuresRef}>
        <h2 className="section-title">How We Can Help</h2>
        <div className="features-grid">
          <div className="feature-card" onClick={() => navigate("/game")}>
            <div className="feature-icon">🎯</div>
            <h3>Symbol Learning</h3>
            <p>Interactive games to help learn and recognize important symbols and signs</p>
          </div>
          <div className="feature-card" onClick={() => navigate("/face-prediction")}>
            <div className="feature-icon">😊</div>
            <h3>Emotion Recognition</h3>
            <p>AI-powered tools to understand and express emotions better</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Visual Support</h3>
            <p>Picture-based communication aids and visual schedules</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Community</h3>
            <p>Connect with others and share experiences in a supportive environment</p>
          </div>
        </div>
      </div>

      <div className="welcome-message">
        <div className="message-card">
          <h3>You're Not Alone</h3>
          <p>
            Every individual with autism is unique and valuable. This platform is designed to celebrate 
            those differences while providing practical tools and support. Take your time exploring, 
            and remember that every small step forward is a victory worth celebrating.
          </p>
          <div className="support-note">
            <span>💙 Made with understanding and care</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
