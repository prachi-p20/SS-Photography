import React from "react";
import styles from "./AboutUs.module.css";
import AboutImage from "../images/main_img.jpg"; 
import AboutSection from "./AboutSection1";
import StorySection from "./AboutSection2";
import MeetShreyas from "./AboutSection3";
import Studio from "./Studio";
import Footer from "./Footer";
const AboutUs: React.FC = () => {
  return (
    <>
      <div className={styles.container}>
        <nav className={styles.navbar}>
          <div className={styles.logo}>SS Photography</div>
          <ul className={styles.nav_links}>
            <li><a href="/">HOME</a></li>
            <li><a href="/gallery">GALLERIES</a></li>
            <li><a href="/about">ABOUT</a></li>
            <li><a href="/services">SERVICES</a></li>
            <li><a href="/contact">CONTACT</a></li>
            <li><a href="/getintouch">GET IN TOUCH</a></li>
          </ul>
        </nav>
      </div>
      <div
        className={styles.hero}
        style={{ backgroundImage: `url(${AboutImage})` }}
      >

        <div className={styles.overlay}>
          <h1 className={styles.title}>ABOUT US</h1>
          <p className={styles.subtitle}>
            THE STORY OF HOW WE BECAME WEDDING PHOTOGRAPHERS
          </p>
        </div>
      </div>
    <div>
        <AboutSection />
        <StorySection/>
        <MeetShreyas/>
        <Studio/>
        <Footer/>
      </div>
      </>
  );
};

export default AboutUs;
