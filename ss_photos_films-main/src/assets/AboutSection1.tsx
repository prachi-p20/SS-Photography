import React from "react";
import "./AboutSection1.css";

const AboutSection: React.FC = () => {
  return (
    <div className="about-container">
      {/* Left Side */}
      <div className="about-left">
        <h1>FOR THE LOVE OF <br /> ART AND TIMELESS <br /> MEMORIES</h1>
        <p>STORIES THAT LIVE FOREVER</p>
      </div>

      {/* Right Side */}
      <div className="about-right">
        <p>
          SS Studio Is The Passion Project Of Shreyaa Saucardekar & Team.
          What Began As A Simple Love For Creativity And Design Soon
          Transformed Into A Journey Of Capturing Emotions, Celebrations,
          And Life’s Most Treasured Moments. From Experimenting With Design
          And Visuals To Telling Stories Through The Lens, We Discovered
          That Every Frame Could Hold Not Just An Image But A Memory.
        </p>
        <p>
          At SS Studio, The Idea Is Simple: Create Visual Stories That Blend
          Artistry With Authenticity. With A Documentary And Creative
          Storytelling Style, SS Studio Captures The Joy, The Beauty, And
          Those Fleeting Moments In-Between That Truly Define A Celebration.
        </p>
        <p className="tagline">
          CRAFTING STORIES, CREATING LEGACIES SINCE THE VERY FIRST FRAME!
        </p>
      </div>
    </div>
  );
};

export default AboutSection;
