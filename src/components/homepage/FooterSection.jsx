import React from "react";
import "./FooterSection.css";
import logo from "../../assets/vrushtilogo.png";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function FooterSection() {
  return (
    <footer className="footer-section">
      <div className="footer-top">
        <div className="logo-row">
          <img src={logo} alt="Vrushti logo" />
          <div className="logo-line"></div>
        </div>

        <h2>
          Protect nature with Solaric – premium designs crafted for true green
          living enthusiasts.
        </h2>
      </div>

      <div className="footer-bottom">
        <div className="footer-contact">
          <div className="contact-item">
            <FaPhoneAlt className="icon" />
            <div>
              <p>+91 9925006110 / 93161 92564</p>
              <small>Phone number</small>
            </div>
          </div>

          <div className="divider"></div>

          <div className="contact-item">
            <FaEnvelope className="icon" />
            <div>
              <p>vrushtisolar2025@gmail.com</p>
              <small>Email address</small>
            </div>
          </div>

          <div className="divider"></div>

          <div className="contact-item">
            <FaMapMarkerAlt className="icon" />
            <div>
              <p>Gujarat, India</p>
              <small>
                Shop no. 1-5 Trimurti plaza, opp Ladhapura School, Near Bus
                station Dhanera, 385310
              </small>
            </div>
          </div>
        </div>

        <div className="footer-right">
          <ul>
            <li>
              <Link to="/">About Us</Link>
            </li>

            <li>
              <Link to="/service">Service</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
