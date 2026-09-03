import React, { useState } from "react";
import "../Header1.css";
import {download} from "../Hero/ChildheroLeft";


const RightNavbar = () => {

  function test(e){
    e.preventDefault();
    download();
  }

  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="right-navbar">
      
      {/* Hamburger button */}
      <div className="hamburger-menu">
        <button onClick={() => setShowMenu(!showMenu)}>
          {showMenu ? "✕" : "☰"}
        </button>
      </div>


      {/* Navbar links */}
      <ul className={showMenu ? "nav-links active" : "nav-links"}>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skill">Skills</a></li>
        <li><a href="#project">Projects</a></li>
        <li><a href="#education">Education</a></li>
        <li onClick={test}><a href="">Resume</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#">Blog</a></li>
      </ul>

    </div>
  );
};

export default RightNavbar;