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
        <h3 id="score-display">{`$${commaNumber(stats.score.toFixed(2))}`}</h3>
      </div>
    </>
  );
};

export default Score;
