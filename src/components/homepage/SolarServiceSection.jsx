import React from "react";
import "./SolarServiceSection.css";
import { FaSolarPanel, FaLightbulb, FaWind } from "react-icons/fa";
import { Link } from "react-router-dom";

const SolarServiceSection = () => {
  return (
    <section className="solar-service">
      <div className="solar-container">
        <div className="solar-left">
          <p className="solar-tag">GREEN ENERGY SOLUTION</p>

          <h2>
            Serve quality service <br />
            in solar & wind
          </h2>

          <p className="solar-desc">
            Dedicated to transforming the way energy is consumed, offering clean
            and renewable solar solutions ever.
          </p>

          <Link to="/contact" className="quote-button">
            GET A QUOTE
          </Link>
        </div>

        <div className="solar-right">
          <div className="solar-card">
            <div className="card-icon">
              <FaSolarPanel />
            </div>

            <div>
              <h3>Energy solutions</h3>
              <p>
                Delivering innovative and sustainable energy strategies tailored
                to meet modern demands.
              </p>
              <span className="read-more">READ MORE</span>
            </div>
          </div>

          <div className="solar-card">
            <div className="card-icon">
              <FaLightbulb />
            </div>

            <div>
              <h3>Global expertise</h3>
              <p>
                Empowering businesses worldwide with proven solutions and
                exceptional industry insights.
              </p>
              <span className="read-more">READ MORE</span>
            </div>
          </div>

          <div className="solar-card">
            <div className="card-icon">
              <FaWind />
            </div>

            <div>
              <h3>Residential solutions</h3>
              <p>
                Simplifying home energy needs with efficient, cost-effective,
                and eco-friendly technologies.
              </p>
              <span className="read-more">READ MORE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolarServiceSection;
