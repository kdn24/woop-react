import { useContext, useEffect, useState } from "react";
import { climbVarsContext, climbVarsDispatchContext } from "./Climb";
import { updateValues, roundTo } from "../../../App";

const ClimbBetDiv = () => {
  const [vars, dispatch] = [
    useContext(climbVarsContext),
    useContext(climbVarsDispatchContext),
  ];

  const [bet, setBet] = useState(() => {
    // Initialize from localStorage or fallback to 50
    const storedBet = parseFloat(localStorage.getItem("initialBet"));
    return storedBet || 50;
  });

  const [error, setError] = useState("");

  const handleDoubleClick = () => {
    const score = parseFloat(localStorage.getItem("score")) || 0;
    let newBet = roundTo(bet * 2, 2);

    if (newBet > score) {
      newBet = score;
    }
    setBet(newBet);
  };

  const handleHalfClick = () => {
    setBet((prevBet) => roundTo(prevBet * 0.5, 2));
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
    const score = parseFloat(localStorage.getItem("score")) || 0;
    if (bet > score) {
      setError("No Overbetting!");
      return;
    }

    setError("");

    // Update context and localStorage
    dispatch({ type: "setBet", new: bet });
    localStorage.setItem("score", roundTo(score - bet, 2));
    updateValues();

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
      {error && <div className="error-message">{error}</div>}
    </>
  );
};

export default ClimbBetDiv;
