import React from "react";
import styles from "./Studio.module.css";

const Studio: React.FC = () => {
  return (
    <section className={styles.studioSection}>
      <div className={styles.overlay}>
        <h2 className={styles.studioTitle}>OUR STUDIO</h2>
        <p className={styles.studioText}>
          SS Studio Is More Than Four Walls It’s A Creative Sanctuary Where
          Ideas Turn Into Stories And Passion Meets Art. With Vibrant
          Workstations, Cozy Brainstorming Corners, And A Shooting Space Filled
          With Natural Light, Every Detail Is Designed To Spark Inspiration.
          Here, Coffee Fuels Conversations, Creativity Flows Freely, And Every
          Project Feels Like A Celebration.
        </p>
      </div>
    </section>
  );
};

export default Studio;
