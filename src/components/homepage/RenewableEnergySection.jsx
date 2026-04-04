import React from "react";
import "./RenewableEnergySection.css";
import { FaLeaf, FaSolarPanel } from "react-icons/fa";

import solarImage from "../../assets/v5.png";

const RenewableEnergySection = () => {
  return (
    <section className="renewable-section">
      <div className="renewable-container">
        <div className="renewable-image">
          <img src={solarImage} alt="Solar Worker" />

          <div className="project-badge">
            <h2>50+</h2>
            <p>
              Projects completed <br /> in last 5 years.
            </p>
          </div>
        </div>

        <div className="renewable-content">
          <p className="section-tag">SINCE FROM 1998</p>

          <h2 className="section-title">
            The top renewable <br /> energy solutions.
          </h2>

          <p className="section-desc">
            We are dedicated to transforming the way energy is consumed,
            offering clean and renewable solar solutions tailored to meet your
            unique needs.
          </p>

          <div className="features">
            <div className="feature-item">
              <FaLeaf className="feature-icon" />
              <span>Up to 30% energy savings on average.</span>
            </div>

            <div className="feature-item">
              <FaSolarPanel className="feature-icon" />
              <span>Durable and efficient solar panels.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RenewableEnergySection;
