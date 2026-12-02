import React, { useState } from 'react';
import './ImageCarousel.css';
import images3 from '../images/image2.png';
import images1 from '../images/main_img.jpg';
import images2 from '../images/image3.jpg';
import images4 from '../images/rightArrow.png';
import images5 from '../images/leftArrow.png';

const images = [
    images1,
    images2,
    images3
];

const ImageCarousel: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        const index = (currentIndex - 1 + images.length) % images.length;
        setCurrentIndex(index);
    };

    const nextSlide = () => {
        const index = (currentIndex + 1) % images.length;
        setCurrentIndex(index);
    };

    return (
        <div className="carousel-container">
            <div className="carousel-image-wrapper">
                <img src={images[currentIndex]} alt="Carousel" className="carousel-image" />
                <div className="overlay-text">
                    <h1>CAPTURING LOVE STORIES</h1>
                    <p>UNSCRIPTED. RAW. AUTHENTIC</p>
                </div>
                <button className="carousel-arrow left-arrow" onClick={prevSlide}>
                    <img src={images5} alt="Previous" className="arrow-image" />
                </button>
                     <button className="carousel-arrow right-arrow" onClick={nextSlide}>
  <div className="arrow-content">
    <span className="current-index">{(currentIndex + 1).toString().padStart(2, '0')}</span>
    <img src={images4} alt="Next" className="arrow-image" />
    <span className="total-index">{images.length.toString().padStart(2, '0')}</span>
  </div>
</button>
                
            </div>
        </div>
    );
};

export default ImageCarousel;

