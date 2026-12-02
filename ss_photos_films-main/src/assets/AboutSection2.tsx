import React from "react";
import styles from "./AboutSection2.module.css";
import sampleImage from "../images/Story.jpg"; // replace with your image path

const StorySection: React.FC = () => {
  return (
    <section className={styles.storySection}>
      <div className={styles.textContainer}>
        <p>
          EVERY WEDDING TELLS <br />
          A STORY,
        </p>
        <p>
          AT SS PHOTO & FILMS <br />
          WE FEEL BLESSED TO <br />
          MAKE STORYTELLING <br />
          OUR PROFESSION!
        </p>
      </div>
      <div className={styles.imageContainer}>
        <img src={sampleImage} alt="Storytelling" />
      </div>
    </section>
  );
};

export default StorySection;
