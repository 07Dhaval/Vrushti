import React from "react";
import "./recentWorks.css";
import v1 from "../../assets/v1.mp4";
import v2 from "../../assets/v2.mp4";
import v3 from "../../assets/v3.mp4";
import v6 from "../../assets/v6.mp4";
import v5 from "../../assets/v5.mp4";


const works = [
  {
    id: 1,
    video: v1,
  },
  {
    id: 2,
    video: v2,
  },
  {
    id: 3,
    video: v3,
  },
  {
    id: 4,
    video: v6,
  },
  {
    id: 5,
    video: v5,
  },
];

const RecentWorks = () => {
  return (
    <section className="works-section">

      <div className="works-header">
        <span className="works-label">WORK</span>
        <h2>Our Recent Works</h2>
        <p>
          With a mission to make solar power accessible, we combine cutting-edge
          technology with outstanding customer service.
        </p>

        {/* <button className="news-btn">MORE NEWS</button> */}
      </div>

      <div className="works-grid">
        {works.map((work) => (
          <div className="work-card" key={work.id}>
            <video
              src={work.video}
              autoPlay
              loop
              muted
              playsInline
              className="work-video"
            />
          </div>
        ))}
      </div>

    </section>
  );
};

export default RecentWorks;