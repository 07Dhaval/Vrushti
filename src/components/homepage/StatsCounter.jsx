import React, { useEffect, useState } from "react";
import { FaHome, FaMapMarkedAlt, FaIndustry, FaHeadset } from "react-icons/fa";
import "./StatsCounter.css";

const statsData = [
  {
    icon: <FaHome />,
    number: 1000,
    suffix: "+",
    label: "HAPPY CLIENTS",
  },
  {
    icon: <FaIndustry />,
    number: 1000,
    suffix: "+",
    label: "PROJECTS COMPLETED",
  },
  {
    icon: <FaMapMarkedAlt />,
    number: 25,
    suffix: "+",
    label: "CITIES ACROSS INDIA",
  },
  {
    icon: <FaHeadset />,
    number: 24,
    suffix: "/7",
    label: "SUPPORT AVAILABLE",
  },
];

const CounterItem = ({ icon, number, suffix, label }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = number / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= number) {
        setCount(number);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [number]);

  let display = count;
  if (number >= 1000) {
    display = Math.floor(count / 1000) + "k";
  }

  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>

      <p className="stat-label">{label}</p>

      <h2 className="stat-number">
        {display}
        {suffix}
      </h2>
    </div>
  );
};

const StatsCounter = () => {
  return (
    <section className="stats-section">
      <div className="stats-container">
        {statsData.map((item, index) => (
          <CounterItem key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

export default StatsCounter;
