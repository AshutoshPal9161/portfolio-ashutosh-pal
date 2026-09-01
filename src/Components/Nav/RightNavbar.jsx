import React, { useState } from "react";
import "../Header1.css";

const RightNavbar = () => {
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
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Skills</a></li>
        <li><a href="#">Projects</a></li>
        <li><a href="#">Education</a></li>
        <li><a href="#">Resume</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">Blog</a></li>
      </ul>

    </div>
  );
};

export default RightNavbar;