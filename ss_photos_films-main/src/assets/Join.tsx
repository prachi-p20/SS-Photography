

// import React from 'react';
// import './Join.css';
// import PhotographerIcon from '../images/Photography.png';
// import VideographerIcon from '../images/Videography.png';
// import EditorIcon from '../images/Editor.png';
// import ContentCreatorIcon from '../images/Content Creator.png';
// import Arrow from '../images/Arrow Side.png';

// const teamData = [
//   {
//     title: 'Photographer',
//     description: 'Click with us, create memories.',
//     icon: PhotographerIcon,
//     link: '#',
//   },
//   {
//     title: 'Videographer',
//     description: 'Capture life in motion with us.',
//     icon: VideographerIcon,
//     link: '#',
//   },
//   {
//     title: 'Editor',
//     description: 'Join us to edit stories.',
//     icon: EditorIcon,
//     link: '#',
//   },
//   {
//     title: 'Content Creator',
//     description: 'Turn ideas into impact with us.',
//     icon: ContentCreatorIcon,
//     link: '#',
//   },
// ];

// const Join: React.FC = () => {
//   return (
//     <div className="team-container">
//       <h2>Join Our Team</h2>
//       <div className="cards-wrapper">
//         {teamData.map((member, index) => (
//           <div className="team-card" key={index}>
//             <div className="card-content">
//               <img src={member.icon} alt={member.title} className="team-icon" />
//               <h3>{member.title}</h3>
//               <p>{member.description}</p>
//             </div>
            
//             {/* Animated Button */}
//             <button className="join-button">
//               <span className="text-wrapper">
//                 <span className="text text-default">Join Us</span>
//                 <span className="text text-hidden">Join Us</span>
//               </span>
              
//               <span className="arrow-circle">
//                 <span className="arrow-wrapper">
//                   <span className="arrow arrow-default">
//                     <img src={Arrow} alt="Arrow" />
//                   </span>
//                   <span className="arrow arrow-hover">
//                     <img src={Arrow} alt="Arrow" />
//                   </span>
//                 </span>
//               </span>
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Join;


import React from 'react';
import './Join.css';
import PhotographerIcon from '../images/Photography.png';
import VideographerIcon from '../images/Videography.png';
import EditorIcon from '../images/Editor.png';
import ContentCreatorIcon from '../images/Content Creator.png';
import Arrow from '../images/Arrow Side.png';

const teamData = [
  {
    title: 'Photographer',
    description: 'Click with us, create memories.',
    icon: PhotographerIcon,
    link: '#',
  },
  {
    title: 'Videographer',
    description: 'Capture life in motion with us.',
    icon: VideographerIcon,
    link: '#',
  },
  {
    title: 'Editor',
    description: 'Join us to edit stories.',
    icon: EditorIcon,
    link: '#',
  },
  {
    title: 'Content Creator',
    description: 'Turn ideas into impact with us.',
    icon: ContentCreatorIcon,
    link: '#',
  },
];

const Join: React.FC = () => {
  return (
    <div className="team-container">
      <h2>Join Our Team :</h2>
      <div className="cards-wrapper">
        {teamData.map((member, index) => (
          <div className="team-card" key={index}>
            <div className="card-content">
              <img src={member.icon} alt={member.title} className="team-icon" />
              <h3>{member.title}</h3>
              <p>{member.description}</p>
            </div>

            <button className="join-button">
              <span className="text-wrapper">
                <span className="text text-default">Join Us</span>
                <span className="text text-hidden">Join Us</span>
              </span>
              <span className="arrow-circle">
                <span className="arrow-wrapper">
                  <span className="arrow arrow-default">
                    <img src={Arrow} alt="Arrow" />
                  </span>
                  <span className="arrow arrow-hover">
                    <img src={Arrow} alt="Arrow" />
                  </span>
                </span>
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Join;
