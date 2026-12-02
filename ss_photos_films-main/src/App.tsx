import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./assets/Home";
import WeddingGallery from "./assets/WeddingGallery";
import AboutUs from "./assets/AboutUs";


const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/gallery" element={<WeddingGallery />} />
        <Route path="/about" element={<AboutUs/>}/>
      </Routes>
    </Router>
  );
};

export default App;
