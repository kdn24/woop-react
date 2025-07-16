import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header id="main-header">
      <div id="logo-title-container">
        <img src=".../public/Logo.png" alt="Logo" id="logo-img" />
        <h3 id="title">STACKS</h3>
      </div>

      <nav id="main-nav">
        <ul id="nav-list">
          <li>
            <Link to="/play">Play</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/privacy">Privacy</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
