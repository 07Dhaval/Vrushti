import React, { useState } from "react";
import "./AboutSection.css";
import ab1 from "../../../assets/v2.png";
const TABS = {
  mission:
    "We are dedicated to transforming the way energy is consumed, offering clean and renewable solar solutions tailored to meet your unique needs.",
  vision:
    "Our vision is to be the world's leading renewable energy company, creating a sustainable future where every home and business runs on clean, affordable solar energy.",
  expertise:
    "With over 25 years of experience in solar technology, our team delivers cutting-edge installation quality and unmatched after-sales support across 10+ countries.",
};

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState("mission");

  return (
    <section className="about">
      <div className="about__inner">
        <div className="about__content">
          <p className="about__tag">SINCE FROM 1998</p>

          <h2 className="about__heading">
            The top renewable
            <br />
            energy solutions.
          </h2>

          <div className="about__tabs">
            {Object.keys(TABS).map((tab) => (
              <button
                key={tab}
                className={`about__tab${activeTab === tab ? " active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                OUR {tab.toUpperCase()}
              </button>
            ))}
          </div>

          <p className="about__tab-text">{TABS[activeTab]}</p>

          <div className="about__stats">
            <div>
              <span className="about__stat-num">50+</span>
              <span className="about__stat-label">
                Projects completed
                <br />
                in last 5 years.
              </span>
            </div>
            <div>
              <span className="about__stat-num">120+</span>
              <span className="about__stat-label">
                Daily solar panel
                <br />
                ready built.
              </span>
            </div>
          </div>
        </div>

        <div className="about__image-col">
          <div className="about__image-wrap">
            <img src={ab1} alt="Solar technician" />
          </div>
          <div className="about__badge">
            <svg width="50" height="50" viewBox="0 0 60 60">
              <circle
                cx="30"
                cy="30"
                r="26"
                fill="white"
                stroke="#eee"
                strokeWidth="1"
              />
              <path
                d="M30 14 L33.5 24 L44 24 L35.5 30.5 L38.5 41 L30 34.5 L21.5 41 L24.5 30.5 L16 24 L26.5 24 Z"
                fill="#FFC107"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
