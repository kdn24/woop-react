import { useContext } from "react";
import { commaNumber, StatsContext, StatsDispatchContext } from "../../App";
import "./Stats.css";

const Stats = () => {
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  return (
    <div>
      <h1>Stats</h1>
      <h3>{`$${commaNumber(stats.score)}`}</h3>
    </div>
  );
};

export default Stats;
