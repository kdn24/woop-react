import { useEffect, useState, useContext } from "react";
import "./Score.css";
import { StatsContext, StatsDispatchContext } from "../../App";
import { commaNumber } from "../../App";

const Score = () => {
  const [stats, dispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  return (
    <>
      <div id="score-div">
        <h4 id="level-display">{`LVL ${stats.level}`}</h4>
        <h3 id="score-display">{`$${stats.score.toLocaleString("fullwide", {
          minimumFractionDigits: 2,
        })}`}</h3>
      </div>
    </>
  );
};

export default Score;
