import React from "react";
import "./CTABanner.css";
import ab2 from "../../../assets/ab2.png";

export default function CTABanner() {
  return (
    <section className="cta-banner" id="contact">
      <img className="cta-banner__bg" src={ab2} alt="Solar panels field" />
      <div className="cta-banner__overlay" />

      <div className="cta-banner__content">
        <h2 className="cta-banner__heading">
          Need modern solar &amp; wind
          <br />
          service help?
        </h2>
        <p className="cta-banner__sub">
          14-day free trial. No credit card required.
        </p>
        <div className="cta-banner__btns">
          <button className="cta-banner__btn-green">
            +91 9925006110 / 9316192564
          </button>
          <button className="cta-banner__btn-outline">
            vrushtisolar2025@gmail.com
          </button>
        </div>
      </div>
    </section>
  );
}
