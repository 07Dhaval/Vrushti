import React from "react";
import "./SolarTextSlider.css";

const SolarTextSlider = () => {
  const text1 = "Elevate your energy with premium solar solutions  &";
  const text2 = "Engineered for efficiency. Designed for sustainability.";

  return (
    <section className="solar-slider">
      <div className="slider-row outline scroll-right">
        <div className="slider-track">
          <span>{text1}</span>
          <span>{text1}</span>
          <span>{text1}</span>
          <span>{text1}</span>
        </div>
      </div>

      <div className="slider-row solid scroll-left">
        <div className="slider-track">
          <span>{text2}</span>
          <span>{text2}</span>
          <span>{text2}</span>
          <span>{text2}</span>
        </div>
      </div>

      <div className="slider-row outline scroll-right">
        <div className="slider-track">
          <span>{text1}</span>
          <span>{text1}</span>
          <span>{text1}</span>
          <span>{text1}</span>
        </div>
      </div>
    </section>
  );
};

export default SolarTextSlider;
