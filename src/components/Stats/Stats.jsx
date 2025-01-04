import { useEffect, useState, useContext } from "react";
import "./Stats.css";
import { StatsContext, StatsDispatchContext } from "../../App";
import { commaNumber } from "../../App";

const Stats = () => {
  const [stats, dispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  return (
    <>
      <div id="stats-div">
        <h3 id="score-display">{`$${commaNumber(stats.score.toFixed(2))}`}</h3>
      </div>
    </>
  );
};

export default Stats;
