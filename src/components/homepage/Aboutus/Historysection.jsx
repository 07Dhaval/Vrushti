import React from "react";
import "./HistorySection.css";
import { Link } from "react-router-dom";

const TIMELINE = [
  {
    year: "2005",
    title: "Journey was started",
    desc: "We first started our business operations.",
  },
  { year: "2009", title: "Journey was started", desc: "" },
  { year: "2015", title: "Worldwide base 10+", desc: "" },
  { year: "2021", title: "Captured more company", desc: "" },
];

export default function HistorySection() {
  return (
    <section className="history">
      <div className="history__inner">
        <div className="history__left">
          <p className="history__tag">HISTORY</p>
          <h2 className="history__heading">
            You can see our happy
            <br />& smooth journey
          </h2>
          <p className="history__desc">
            With a mission to make solar power accessible, we combine
            cutting-edge technology with outstanding customer service.
          </p>

          <Link to="/contact" className="history__btn">
            CONTACT US
          </Link>
        </div>

        <div className="history__right">
          <div className="history__timeline">
            {TIMELINE.map((item, i) => (
              <div className="history__item" key={i}>
                <span className="history__year">{item.year}</span>
                <p className="history__item-title">{item.title}</p>
                {item.desc && <p className="history__item-desc">{item.desc}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
