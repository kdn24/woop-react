import React from "react";
import "./Stats.css";

const Stats = () => {
  return (
    <>
      <div id="stats-div">
        <h3 id="level-display">Level: 1</h3>
        <h3 id="rebirth-display">Rebirth: 0</h3>
        <div className="break"></div>
        <h3 id="score-display">$0.00</h3>
      </div>
    </>
  );
};

export default Stats;
