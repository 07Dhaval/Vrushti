import React from "react";
import "./testimonials.css";

import person1 from "../../assets/1.png";
import person2 from "../../assets/2.png";
import avatar from "../../assets/3.png";

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-left">
        <p className="tag">TESTIMONIALS</p>

        <h2>
          Join the 1000+ <br />
          reputed happy <br />
          user trusting us.
        </h2>

        <div className="phone-box">
          <div className="phone-icon">📞</div>

          <img src={avatar} alt="user" />

          <div>
            <p className="phone-label">PHONE NUMBER</p>
            <p className="phone-number">+91 9925006110 / 9316192564</p>
          </div>
        </div>
      </div>

      <div className="testimonials-right">
        <div className="testimonial-card">
          <p className="small-title">QUALITY SETUP</p>

          <p className="testimonial-text">
            Their tailored panel design maximized sunlight capture, helping me
            achieve the greatest savings.
          </p>

          <div className="testimonial-user">
            <img src={person1} alt="person" />
            <div>
              <p className="role">HEAD OF IDEA</p>
              <p className="name">Penelope N. Harris</p>
            </div>
          </div>
        </div>

        <div className="testimonial-card">
          <p className="small-title">QUALITY SETUP</p>

          <p className="testimonial-text">
            Their customized panel design optimized sunlight absorption,
            allowing me to maximize my savings.
          </p>

          <div className="testimonial-user">
            <img src={person2} alt="person" />
            <div>
              <p className="role">SEO EXPERT</p>
              <p className="name">Amelia K. Hamilton</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
