import React from "react";
import "./experience.css";

import solarImage from "../../assets/v6.png";

export default function Experience() {
  return (
    <section className="experience-section">
      <div className="experience-image">
        <img src={solarImage} alt="solar" />
      </div>

      <div className="experience-content">
        <p className="tag">FUN FACTS</p>

        <h2>
          10+ years of experience <br />
          in the solar industry
        </h2>

        <div className="progress-item">
          <div className="progress-title">
            <span>Quality solar panels</span>
            <span>90%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill w90"></div>
          </div>
        </div>

        <div className="progress-item">
          <div className="progress-title">
            <span>Clean energy solutions</span>
            <span>52%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill w52"></div>
          </div>
        </div>

        <div className="progress-item">
          <div className="progress-title">
            <span>Durable and efficient</span>
            <span>67%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill w67"></div>
          </div>
        </div>

        {/* <button className="quote-btn">GET A QUOTE</button> */}
      </div>
    </section>
  );
}
