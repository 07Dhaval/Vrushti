import React from "react";
import "./ContactHero.css";
import heroMan from "../../../assets/v5.png";

const ContactHero = () => {
  return (
    <section className="contactHero">
      <div className="heroLeft">
        <p className="heroTag">GREEN ENERGY SOLUTION</p>
        <h1>Get in touch</h1>
      </div>

      <div className="heroRight">
        <img src={heroMan} alt="worker" />
      </div>
    </section>
  );
};

export default ContactHero;
