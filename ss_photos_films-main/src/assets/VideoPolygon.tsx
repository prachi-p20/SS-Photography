import React from 'react';
import './VideoPolygon.css';
import SampleVideo from '../images/Video.mp4';

const VideoPolygon: React.FC = () => {
  return (
    <section className="hero-container">
      <div className="video-wrapper">
        <video className="hero-video" autoPlay loop muted>
          <source src={SampleVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="hero-overlay">
        <h1>SOUL + CINEMA</h1>
        <p>
          Every Wedding Is Unique And So Are Our Films. For Past 8 Years ROTC Has Set New
          Benchmarks Of Storytelling Within Wedding Realm And Beyond. We Are Fortunate To Have
          Experienced So Unique Cultures And Traditions Across 25 Countries And To Document
          Stories That Continuously Overwhelm Us.
        </p>
      </div>
    </section>
  );
};

export default VideoPolygon;
