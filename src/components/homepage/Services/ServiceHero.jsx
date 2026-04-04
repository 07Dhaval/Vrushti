import React from "react";
import "./ServiceHero.css";
import heroMan from "../../../assets/v2.png";
export default function ServiceHero() {
  return (
    <section className="contactHero">
      <div className="heroLeft">
        <p className="heroTag">GREEN ENERGY SOLUTION</p>
        <h1>Our Services</h1>
      </div>

      <div className="heroRight">
        <img src={heroMan} alt="worker" />
      </div>
    </section>
  );
}
