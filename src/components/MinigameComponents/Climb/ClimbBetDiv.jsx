import { useContext, useEffect, useState } from "react";
import { climbVarsContext, climbVarsDispatchContext } from "./Climb";
import { StatsContext, StatsDispatchContext } from "../../../App";
import { roundTo } from "../../../App";

const ClimbBetDiv = () => {
  const [vars, dispatch] = [
    useContext(climbVarsContext),
    useContext(climbVarsDispatchContext),
  ];
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  const [bet, setBet] = useState(() => {
    // Initialize from localStorage or fallback to 50
    const storedBet = parseFloat(localStorage.getItem("initialBet"));
    return storedBet || 50;
  });

  const [error, setError] = useState("");

  const handleDoubleClick = () => {
    const score = stats.score;
    let newBet = roundTo(bet * 2, 2);

    if (newBet > score) {
      newBet = score;
    }
    setBet(newBet);
  };

  const handleHalfClick = () => {
    setBet((prevBet) => Math.floor(prevBet * 0.5 * 100) / 100);
  };

  const handleBetChange = (e) => {
    const value = parseFloat(e.target.value).toFixed(2);
    if (value < 0) {
      setBet(0);
    } else {
      setBet(roundTo(value, 2));
    }
  };

  const handleBetClick = () => {
    let score = stats.score;
    if (bet > score) {
      setError("No Overbetting!");
      return;
    }
    setError("");

    score = roundTo(score - bet, 2);

    // Update bet and score
    dispatch({ type: "setBet", new: bet });
    statsDispatch({ type: "setScore", new: score });

    // Set to game mode
    dispatch({ type: "setGameMode", new: true });
  };

  // Sync `bet` with localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("initialBet", bet);
  }, [bet]);

  return (
    <>
      <div id="bet-div">
        <div>
          <button className="bet-multi" onClick={handleDoubleClick}>
            2x
          </button>
          <button className="bet-multi" onClick={handleHalfClick}>
            0.5x
          </button>
        </div>
        <input
          type="number"
          id="bet-input"
          value={bet}
          onChange={handleBetChange}
          step={0.01}
          min={0}
        />
        <button id="bet-button" onClick={handleBetClick}>
          BET
        </button>
      </div>
      {error && <div id="error-message">{error}</div>}
    </>
  );
};

export default ClimbBetDiv;
