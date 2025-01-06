import React from "react";
import "./LevelDisplay.css";

const LevelDisplay = () => {
  return (
    <div id="level-display-div">
      <div id="xp-bar-total">
        <h1 id="level-value-display"></h1>
        <div id="xp-bar-value"></div>
      </div>
    </div>
  );
};

export default LevelDisplay;
