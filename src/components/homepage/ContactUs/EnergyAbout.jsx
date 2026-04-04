import React from "react";
import "./EnergyAbout.css";
import office from "../../../assets/v6.png";

const EnergyAbout = () => {
  return (
    <section className="energySection">
      <div className="energyContainer">
        <div className="energyText">
          <span className="miniTitle">SINCE FROM 1998</span>

          <h2>The top renewable energy solutions.</h2>

          <p>
            We are dedicated to transforming the way energy is consumed,
            offering clean and renewable solar solutions tailored to meet your
            unique needs.
          </p>

          <div className="stats">
            <div>
              <h3>50+</h3>
              <p>Projects completed in last 5 years.</p>
            </div>

            <div>
              <h3>120+</h3>
              <p>Daily solar panel ready built.</p>
            </div>
          </div>
        </div>

        <div className="energyImage">
          <img src={office} alt="office" />
        </div>
      </div>
    </section>
  );
};

export default EnergyAbout;
