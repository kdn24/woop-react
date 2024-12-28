import { useContext, useEffect, useState } from "react";
import { minesVarsContext, minesVarsDispatchContext } from "./Mines";
import { roundTo, StatsContext, StatsDispatchContext } from "../../../App";

const MinesBetDiv = ({ maxMines = 24, placeMines, calculateMulti }) => {
  const [vars, dispatch] = [
    useContext(minesVarsContext),
    useContext(minesVarsDispatchContext),
  ];
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  const [initialBet, setInitialBet] = useState(() => {
    const storedBet = parseFloat(localStorage.getItem("initialBet"));
    return isNaN(storedBet) ? 50 : roundTo(storedBet, 2);
  });

  const [initialMineCount, setInitialMineCount] = useState(() => {
    const storedCount = parseInt(localStorage.getItem("initialMineCount"));
    return isNaN(storedCount) ? vars.mineCount : storedCount;
  });

  function onDoubleClick() {
    const score = parseFloat(localStorage.getItem("score")) || 0;
    const newValue = Math.min(initialBet * 2, score);
    setInitialBet(roundTo(newValue, 2));
  }

  function onHalfClick() {
    setInitialBet(roundTo(initialBet * 0.5 - 0.005, 2));
  }

  function onBetInputChange(event) {
    const value = Math.max(0, parseFloat(event.target.value) || 0);
    setInitialBet(roundTo(value, 2));
  }

  const onMineInputChange = (e) => {
    let value = parseInt(e.target.value);
    value = isNaN(value) ? 1 : value;
    value = Math.min(24, value);
    setInitialMineCount(value);
  };

  const onBetClicked = () => {
    const bet = initialBet;
    let score = stats.score;

    if (bet > score) return; // Prevent overbetting

    score = roundTo(score - bet, 2);

    dispatch({ type: "setBet", new: bet });
    statsDispatch({ type: "setScore", new: score });

    dispatch({ type: "setGameMode", new: true });
    dispatch({ type: "setMineCount", new: initialMineCount });

    placeMines();
  };

  useEffect(() => {
    localStorage.setItem("initialBet", initialBet);
  }, [initialBet]);

  useEffect(() => {
    dispatch({ type: "setMineCount", new: initialMineCount });
    localStorage.setItem("initialMineCount", initialMineCount);
  }, [initialMineCount]);

  return (
    <div id="bet-div">
      <button className="bet-multi" onClick={onDoubleClick}>
        2x
      </button>
      <button className="bet-multi" onClick={onHalfClick}>
        0.5x
      </button>
      <input
        type="number"
        id="bet-input"
        onChange={onBetInputChange}
        value={initialBet}
      />
      <input
        type="number"
        id="mine-input"
        onChange={onMineInputChange}
        value={initialMineCount}
        min={1}
        max={maxMines}
      />
      <button id="bet-button" onClick={onBetClicked}>
        BET
      </button>
    </div>
  );
};

export default MinesBetDiv;
