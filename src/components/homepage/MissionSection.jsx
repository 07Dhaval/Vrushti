import React from "react";
import "./MissionSection.css";

import img1 from "../../assets/v2.png";
import img2 from "../../assets/v3.png";
import img3 from "../../assets/v4.png";
import img4 from "../../assets/v1.png";

const MissionSection = () => {
  return (
    <section className="mission-section">
      <div className="mission-container">
        <div className="image img-top-left">
          <img src={img1} alt="solar worker" />
        </div>

        <div className="image img-top-right">
          <img src={img2} alt="solar engineer" />
        </div>

        <div className="image img-bottom-left">
          <img src={img3} alt="solar installation" />
        </div>

        <div className="image img-bottom-right">
          <img src={img4} alt="roof solar panel" />
        </div>

        <div className="mission-content">
          <span className="tag">GREEN ENERGY SOLUTION</span>

          <h2>
            Our mission is to deliver innovative and eco-friendly solutions that
            inspire recycling and support sustainable living.
          </h2>

          <p>
            Dedicated to transforming the way energy is consumed, offering clean
            and renewable solar solutions ever.
          </p>

          {/* <button className="quote-btn" >GET A QUOTE</button> */}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
