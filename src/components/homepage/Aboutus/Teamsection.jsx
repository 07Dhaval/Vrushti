import React from "react";
import "./TeamSection.css";

const TEAM = [
  {
    name: "Julian P. Taylor",
    role: "Engineer",
    img: "https://images.unsplash.com/photo-1614023342667-6f060e9d1e04?w=600&q=80",
  },
  {
    name: "Leonardo Hamilton",
    role: "Specialist",
    img: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=600&q=80",
  },
  {
    name: "Sophia J. Carter",
    role: "Advisor",
    img: "https://images.unsplash.com/photo-1622253694242-abeb37a33e97?w=600&q=80",
  },
];

export default function TeamSection() {
  return (
    <section className="team" id="team">
      <div className="team__inner">
        <p className="team__tag">HISTORY</p>
        <h2 className="team__heading">Happy avengers</h2>

        <div className="team__grid">
          {TEAM.map((member, i) => (
            <div className="team__card" key={i}>
              <div className="team__card-img-wrap">
                <img src={member.img} alt={member.name} />
              </div>
              <div className="team__card-info">
                <p className="team__card-name">{member.name}</p>
                <p className="team__card-role">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* <button className="team__more-btn">MORE PLAYERS</button> */}
      </div>
    </section>
  );
}
