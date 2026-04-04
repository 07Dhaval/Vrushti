import React from "react";
import "./logoSlider.css";

import abrel from "../../assets/1logo.png";
import voltas from "../../assets/2logo.png";
import blupine from "../../assets/3logo.png";
import tata from "../../assets/4logo.png";
import waaree from "../../assets/5logo.png";
import logo6 from "../../assets/6logo.png";

const logos = [abrel, voltas, blupine, tata, waaree, logo6];

export default function LogoSlider() {
  return (
    <div className="logo-slider">
      <div className="logo-track">
        {logos.concat(logos).map((logo, index) => (
          <div className="logo-item" key={index}>
            <img src={logo} alt="brand logo" />
          </div>
        ))}
      </div>
    </div>
  );
}
