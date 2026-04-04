import React from "react";
import "./QuoteSection.css";
import engineer from "../../../assets/v4.png";

const QuoteSection = () => {
  return (
    <section className="quoteSection">
      <div className="quoteContainer">
        <div className="quoteImage">
          <img src={engineer} alt="engineer" />
        </div>

        <div className="quoteForm">
          <span className="miniTitle">GET IN TOUCH</span>

          <h2>Request a free quote</h2>

          <form>
            <div className="formRow">
              <input type="text" placeholder="Full Name" />

              <input type="email" placeholder="Email Address" />
            </div>

            <textarea placeholder="Message"></textarea>

            <button
              type="submit"
              className="quote-btn"
              onClick={() =>
                window.open(
                  "https://mail.google.com/mail/?view=cm&fs=1&to=vrushtisolar2025@gmail.com&su=Project%20Discussion&body=Hi%2C%20I%20would%20like%20to%20discuss%20my%20project.",
                  "_blank",
                )
              }
            >
              GET A QUOTE
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
