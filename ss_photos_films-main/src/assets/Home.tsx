import React from "react";
import Navbar from "./NavBar";
import ImageCarousel from './ImageCarousel';
import ImageCard from "./ImageCard"
import VideoPolygon from "./VideoPolygon";
import Join from './Join';
import Get_In_Touch from "./Get_In_Touch";
import Footer from "./Footer";


const Home: React.FC = () => {
  return (
    <>
      <Navbar />
       <ImageCarousel />
       <ImageCard />
       <VideoPolygon/>
       <Join/>
       <Get_In_Touch/>
       <Footer/>
    </>
  );
};

export default Home;

