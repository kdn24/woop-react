import { useContext, useState, useEffect } from "react";
import { roundTo, StatsContext, StatsDispatchContext } from "../../../App";
import { plinkoVarsContext, plinkoVarsDispatchContext } from "./Plinko";

const PlinkoBetDiv = ({ spawnBall, hardKey, doubleKey, halfKey, maxKey }) => {
  const [vars, dispatch] = [
    useContext(plinkoVarsContext),
    useContext(plinkoVarsDispatchContext),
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

  function onDoubleClick() {
    const score = stats.score;
    let newBet = roundTo(bet * 2, 2);

    if (newBet > score) {
      newBet = roundTo(score, 2);
    }
    setBet(newBet);
  }

  function onHalfClick() {
    setBet((prevBet) => Math.floor(prevBet * 0.5 * 100) / 100);
  }

  function onMaxClick() {
    setBet(stats.score);
  }

  function onBetChange(e) {
    setBet(() => {
      if (e.target.value.toString() == "") {
        return "";
      }
      return roundTo(parseFloat(e.target.value), 2);
    });
  }

  function onBetClick() {
    let score = stats.score;

    if (bet == "" || isNaN(bet)) {
      setError("Fill all boxes");
      return;
    }

    if (bet > score) {
      setError("No Overbetting");
      return;
    }

    if (bet.toString().includes("-")) {
      setError("No negative bets");
      return;
    }
    setError("");

    score = roundTo(score - bet, 2);

    // Update bet and score
    dispatch({ type: "setBet", new: bet });
    statsDispatch({ type: "setScore", new: score });

    spawnBall(bet);
  }

  // Sync `bet` with localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("initialBet", bet);
  }, [bet]);

  return (
    <>
      <div id="bet-div">
        <div>
          <button className="bet-multi" onClick={onDoubleClick} ref={doubleKey}>
            2x
          </button>
          <button className="bet-multi" onClick={onHalfClick} ref={halfKey}>
            0.5x
          </button>
          <button className="bet-multi" onClick={onMaxClick} ref={maxKey}>
            MAX
          </button>
        </div>
        <input
          type="number"
          id="bet-input"
          value={bet}
          onChange={onBetChange}
          step={0.01}
          min={0}
        />
        <button id="bet-button" onClick={onBetClick} ref={hardKey}>
          BET
        </button>
      </div>
      {error && <div id="error-message">{error}</div>}
    </>
  );
};

export default PlinkoBetDiv;
