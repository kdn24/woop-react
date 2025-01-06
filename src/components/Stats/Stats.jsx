import { useContext } from "react";
import { commaNumber, StatsContext, StatsDispatchContext } from "../../App";
import "./Stats.css";

const Stats = () => {
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  return (
    <div id="stats-div">
      <h1>Stats</h1>
      <h2 id="score-label">{`Score: $${commaNumber(stats.score)}`}</h2>
      <h2 id=""></h2>
    </div>
  );
};

export default Stats;
