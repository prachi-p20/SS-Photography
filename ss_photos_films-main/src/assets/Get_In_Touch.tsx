// import React, { useEffect, useRef, useState } from "react";
// import "./Get_In_Touch.css";
// import image from '../images/Eve.jpg';

// const Get_In_Touch: React.FC = () => {
//   const sectionRef = useRef<HTMLDivElement | null>(null);
//   const [offset, setOffset] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (!sectionRef.current) return;

//       const rect = sectionRef.current.getBoundingClientRect();
//       const windowHeight = window.innerHeight;

//       // Calculate how far section is in view (0 at top, 1 at bottom)
//       const progress = Math.min(
//         Math.max(0, 1 - rect.top / windowHeight),
//         1
//       );

//       setOffset(progress);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <section className="parallax-section" ref={sectionRef}>
//       <div className="image-container">
//         <img
//           src={image}
//           alt="Bride"
//           className="parallax-image"
//           style={{ transform: `translateY(${(offset - 0.5) * 100}px)` }}
//         />
//       </div>

//       <div className="text-container">
//         <h4>LET’S WORK TOGETHER</h4>
//         <h2>GET IN TOUCH</h2>
//         <p>
//           Whether you’re getting married or would like to enquire about a
//           romantic engagement shoot, we’d love to hear from you.
//         </p>
//         <button className="cta-btn">CONTACT US</button>
//       </div>
//     </section>
//   );
// };

// export default Get_In_Touch;

import React, { useEffect, useRef, useState } from "react";
import "./Get_In_Touch.css";
import image from "../images/Eve.jpg";

const Get_In_Touch: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const progress = Math.min(Math.max(0, 1 - rect.top / windowHeight), 1);
      setOffset(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="parallax-section" ref={sectionRef}>
      {/* Left Image */}
      <div className="image-container">
        <img
          src={image}
          alt="Bride"
          className="parallax-image"
          style={{ transform: `translateY(${(offset - 0.5) * 60}px)` }}
        />
      </div>

      {/* Right Text */}
      <div className="text-container">
        <div className="decor-line top-line"></div>
        <h4>LET’S WORK TOGETHER</h4>
        <h2>GET IN TOUCH</h2>
        <p>
          Whether you’re getting married or would like to enquire about a
          romantic engagement shoot, we’d love to hear from you.
        </p>
        <button className="cta-btn">CONTACT US</button>
        <div className="decor-line bottom-line"></div>
      </div>
    </section>
  );
};

export default Get_In_Touch;

