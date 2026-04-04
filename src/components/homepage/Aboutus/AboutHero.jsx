import React from "react";
import "./AboutHero.css";
import heroMan from "../../../assets/v3.png";
export default function AboutHero() {
  return (
    <section className="contactHero">
      {" "}
      <div className="heroLeft">
        {" "}
        <p className="heroTag">GREEN ENERGY SOLUTION</p>{" "}
        <h1>About Company</h1>{" "}
      </div>{" "}
      <div className="heroRight">
        {" "}
        <img src={heroMan} alt="worker" />{" "}
      </div>{" "}
    </section>
  );
}
