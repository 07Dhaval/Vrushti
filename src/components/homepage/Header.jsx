import React, { useEffect, useState } from "react";
import "./header.css";
import logo from "../../assets/vrushtilogo.png";
import { Link } from "react-router-dom";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-container">
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="logo" />
          </Link>
        </div>

        <nav className="nav">
          <Link to="/">HOME</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/service">SERVICE</Link>
          <Link to="/contact">CONTACT</Link>
        </nav>

        <div className="right-section">
          <Link to="/contact" className="quote-btnn">
            GET A QUOTE
          </Link>

          <div className="hamburger" onClick={() => setMenuOpen(true)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-overlay">
          <div className="mobile-menu">
            <div className="close-btn" onClick={() => setMenuOpen(false)}>
              ✕
            </div>

            <Link to="/" onClick={() => setMenuOpen(false)}>
              HOME
            </Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              ABOUT
            </Link>
            <Link to="/service" onClick={() => setMenuOpen(false)}>
              SERVICE
            </Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              CONTACT
            </Link>

            <Link
              to="/contact"
              className="mobile-quote"
              onClick={() => setMenuOpen(false)}
            >
              GET A QUOTE
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
