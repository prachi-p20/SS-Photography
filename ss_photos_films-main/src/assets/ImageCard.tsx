import React, { useState } from 'react';
import './ImageCard.css';
import BabyShoot from '../images/BabyShoot.jpg';
import Engagement from '../images/Engagement.jpg';
import Haldi from '../images/Haldi.jpg';
import Maternity from '../images/Maternity.jpg';
import PreWedding from '../images/PreWedding.jpg';
import Wedding from '../images/Wedding.jpg';
import Arrow from '../images/Arrow Up.png';


const imageSets = [
  [
    { imageUrl: BabyShoot, title: 'Baby & Kids', description: 'One smile from them can bring happiness worth millions to us.', link: '#' },
    { imageUrl: Wedding, title: 'Wedding', description: 'One smile from them can bring happiness worth millions to us.', link: '#' },
    { imageUrl: Maternity, title: 'Maternity', description: 'A tiny heartbeat, a lifetime of memories.', link: '#' }
  ],
  [
    { imageUrl: PreWedding, title: 'Pre-Wedding', description: 'One smile from them can bring happiness worth millions to us.', link: '#' },
    { imageUrl: Haldi, title: 'Haldi', description: 'One smile from them can bring happiness worth millions to us.', link: '#' },
    { imageUrl: Engagement, title: 'Engagement Ceremony', description: 'One smile from them can bring happiness worth millions to us.', link: '#' }
  ],
  [
    { imageUrl: 'https://via.placeholder.com/320x180?text=Image+7', title: 'Title 7', description: 'Desc 7', link: '#' },
    { imageUrl: 'https://via.placeholder.com/320x180?text=Image+8', title: 'Title 8', description: 'Desc 8', link: '#' },
    { imageUrl: 'https://via.placeholder.com/320x180?text=Image+9', title: 'Title 9', description: 'Desc 9', link: '#' }
  ],
];

interface ImageCardProps {
  imageUrl: string;
  title: string;
  description: string;
  link: string;
}

const SingleImageCard: React.FC<ImageCardProps> = ({ imageUrl, title, description, link }) => {
  return (
    <div className="image-card">
      <div className="image-container1">
        <img src={imageUrl} alt={title} className="image" />

        <a href={link} className="arrow-icon">
          <span className="arrow arrow-default"><img src={Arrow} alt="Arrow"/></span>
          <span className="arrow arrow-hover"><img src={Arrow} alt="Arrow"/></span>
        </a>

        <div className="overlay-content">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

const ImageCard: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);

  return (
    <div className="image-card-container">
      <div className="image-grid">
        {imageSets[currentPage].map((image, index) => (
          <SingleImageCard
            key={index}
            imageUrl={image.imageUrl}
            title={image.title}
            description={image.description}
            link={image.link}
          />
        ))}
      </div>

      <div className="pagination">
        {imageSets.map((_, index) => (
          <button
            key={index}
            className={`page-button ${currentPage === index ? 'active' : ''}`}
            onClick={() => setCurrentPage(index)}
          >
            {/* {index + 1} */}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ImageCard;
