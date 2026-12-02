import React from "react";
import './Footer.css';


const Footer: React.FC = () => {
    return(
        <div className="Footer">
            <div className="section1">
                    <h4>Discover, Share, Contact</h4>
                <div className="social-links" >
                    <a href="#">Instagram</a>
                    <a href="#">Facebook</a>
                    <a href="#">Youtube</a>
                    <a href="#">Whatsapp</a>
                </div>
            </div>
            <div className="section2">
                    <div className="set1">
                            <h4>SS Studio</h4>
                            <p>Kherdi Varchipeth Chiplun Ratnagiri, Maharashtra</p>
                        <div className="mail">
                            <p>abc@gmail.com</p>
                            <p>1236548978</p>
                        </div>
                    </div>
                    <div className="set2">

                            <h3>All Rights Reserved</h3>
                            <p>©2025 SS photography</p>

                        <div className="Terms">
                            <p>Terms And conditions</p>
                        </div>
                    </div>
            </div>
        </div>
    )
}

export default Footer;