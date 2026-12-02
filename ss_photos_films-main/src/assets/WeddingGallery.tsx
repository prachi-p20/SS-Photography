import React, { useState, useEffect } from "react";
import styles from "./WeddingGallery.module.css";
import Image1 from "../images/Image1.jpg";
import Image2 from "../images/Image2.jpg";
import Image3 from "../images/Image3 (3).jpg";
import Image4 from "../images/Image4.jpg";
import Image5 from "../images/Image5.jpg";
import Image6 from "../images/Image6.jpg";
import leftArrow from "../images/Group 5.png";
import rightArrow from "../images/Group 4.png";
import Navbar from "./NavBar";
import Footer from "./Footer";

type ImageData = {
  id: number;
  src: string;
  title1: string;
  title2: string;
  date: string;
};

const images: ImageData[] = [
  { id: 1, src: Image1, title1: "A Love That Grew With Them ", title2: "- Kaustubh & Sayali", date: "June 23, 2025" },
  { id: 2, src: Image2, title1: "The Haldi Day with the beautiful bride", title2: " - Shramika", date: "June 23, 2025" },
  { id: 3, src: Image3, title1: "The Wedding Day In Mumbai ",title2: "- Kaustubh & Sayali", date: "June 23, 2025" },
  { id: 4, src: Image4, title1: "The Wedding Day In Chiplun ",title2: "- Kaustubh & Sayali", date: "June 23, 2025" },
  { id: 5, src: Image5, title1: "The Wedding Day In Chiplun ",title2: "- Kaustubh & Sayali", date: "June 23, 2025" },
  { id: 6, src: Image6, title1: "The Wedding Day In Chiplun ",title2: "- Kaustubh & Sayali", date: "June 23, 2025" },
  
];

const WeddingGallery: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.container1}>
        {/* Left Carousel */}
        <div className={styles.carouselWrapper}>
          <div className={styles.carousel}>
            <img
              src={images[currentIndex].src}
              alt={images[currentIndex].title1}
              className={styles.mainImage}
            />
            <button className={styles.leftArrow} onClick={prevSlide}>
              <img src={leftArrow} alt="Prev" />
            </button>
            <button className={styles.rightArrow} onClick={nextSlide}>
              <img src={rightArrow} alt="Next" />
            </button>
            <div className={styles.caption}>
              <p>{images[currentIndex].date}</p>
              <h4>{images[currentIndex].title1}</h4>
              <h3>{images[currentIndex].title2}</h3>
            </div>
          </div>
        </div>

        {/* Right Side (Independent Scroll) */}
        <div className={styles.gallery}>
          <h2 className={styles.sectionTitle}>WEDDINGS</h2>
         <div className={styles.grid}>
  {images.map((img, idx) => (
    <div
      key={img.id}
      className={`${styles.postCard} ${idx % 2 === 0 ? styles.tall : styles.short}`}
    >
      <img src={img.src} alt={img.title1} />
      <div className={styles.postCaption}>
        <p>{img.date} / Wedding</p>
        <h4>{img.title1}</h4>
        <h3>{img.title2}</h3>
      </div>
    </div>
  ))}
</div>
        </div>
      </div>
    <Footer/>
    </div>
  );
};

export default WeddingGallery;
