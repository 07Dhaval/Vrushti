import React from "react";
import "./HeroSection.css";
import heroImage from "../../assets/solar.png";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero-overlay">
        <p className="hero-subtitle">GREEN ENERGY SOLUTION</p>

        <h1 className="hero-title">
          ENERYGY FOR A <br /> DOPE TOMORROW
        </h1>

        <div className="rating">
          <span className="stars">★★★★★</span>
          <span className="rating-text">1200+ user ratings</span>
        </div>

        <div className="hero-buttons">
          <Link to="/service">
            <button className="service-btn">OUR SERVICES</button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
