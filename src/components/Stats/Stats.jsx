import { useEffect, useState, useContext } from "react";
import "./Stats.css";
import { StatsContext, StatsDispatchContext } from "../../App";
import { commaNumber } from "../../App";

const Stats = () => {
  const [stats, dispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  useEffect(() => {
    dispatch({ type: "setScore", new: 100000000000 });
  }, []);

  return (
    <>
      <div id="stats-div">
        <h3 id="score-display">{`$${commaNumber(
          stats.score.toFixed(2).toString()
        )}`}</h3>
      </div>
    </>
  );
};

export default Stats;
