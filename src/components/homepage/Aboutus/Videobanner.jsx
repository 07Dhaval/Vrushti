import React, { useState } from "react";
import "./VideoBanner.css";

export default function VideoBanner() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="video-banner">
      <img
        className="video-banner__bg"
        src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1600&q=80"
        alt="Solar farm at sunset"
      />
      <div className="video-banner__overlay" />

      {!playing ? (
        <button
          className="video-banner__play"
          onClick={() => setPlaying(true)}
          aria-label="Play video"
        >
          <span className="video-banner__play-icon">▶</span>
          <span className="video-banner__play-label">PLAY</span>
        </button>
      ) : (
        <div className="video-banner__frame-wrap">
          <iframe
            width="800"
            height="450"
            src="https://www.youtube.com/embed/1bU7m4MR3E8?autoplay=1"
            title="Solar Energy Video"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
          <button
            className="video-banner__close"
            onClick={() => setPlaying(false)}
            aria-label="Close video"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
