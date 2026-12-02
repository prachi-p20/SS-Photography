import React from "react";
import styles from "./AboutSection3.module.css";
import sampleImage from '../images/Shreyas.png';
const MeetShreyas: React.FC = () => {
  return (
    <section className={styles.meetSection}>
      {/* Left side (brown background) */}
      <div className={styles.leftPanel}>
          <div className={styles.imageContainer}>
        <img src={sampleImage} alt="Storytelling" />
      </div>
      </div>

      {/* Right side (text content) */}
      <div className={styles.rightPanel}>
        <h2 className={styles.heading}>MEET SHREYAS</h2>
        <h3 className={styles.subheading}>
          DREAMER, VISUAL STORYTELLER, AND THE HEART BEHIND SS PHOTO & FILMS.
        </h3>
        <p>
          Originally a tech enthusiast, Shreyas found his true calling behind
          the lens, where moments turn into timeless memories. From chasing
          creativity in classrooms to capturing love stories through his camera,
          he’s a believer that passion makes work feel like play!
        </p>
        <p>
          When he’s not filming weddings, you’ll find him sketching ideas,
          exploring new art forms, or finding inspiration in everyday life. For
          Shreyas, photography isn’t just a career — it’s a canvas of emotions,
          colors, and stories waiting to be told.
        </p>

        <p className={styles.signature}>Shreyas Sawardekar</p>
      </div>
    </section>
  );
};

export default MeetShreyas;
