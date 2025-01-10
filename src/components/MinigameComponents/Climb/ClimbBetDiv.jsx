import { useContext, useEffect, useState } from "react";
import { climbVarsContext, climbVarsDispatchContext } from "./Climb";
import { StatsContext, StatsDispatchContext } from "../../../App";
import { roundTo } from "../../../App";

const ClimbBetDiv = ({ hardKey, doubleKey, halfKey, maxKey }) => {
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

  function onDoubleClick() {
    const score = stats.score;
    let newBet = roundTo(bet * 2, 2);

    if (newBet > score) {
      newBet = score;
    }
    setBet(newBet);
  }

  function onHalfClick() {
    setBet((prevBet) => Math.floor(prevBet * 0.5 * 100) / 100);
  }

  function onMaxClick() {
    setBet(stats.score.toFixed(2));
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
    if (bet > score) {
      setError("No Overbetting");
      return;
    }

    if (bet.toString().includes("-")) {
      setError("No negative bets");
      return;
    }

    if (bet == "") {
      setError("Fill all boxes");
      return;
    }

    setError("");

    score = roundTo(score - bet, 2);
    console.log(bet);

    // Update bet and score
    dispatch({ type: "setBet", new: bet });
    statsDispatch({ type: "setScore", new: score });

    // Set to game mode
    dispatch({ type: "setGameMode", new: true });
  }

  // set all in; store bet in localstorage
  useEffect(() => {
    let newAllIn = bet == stats.score;
    dispatch({ type: "setAllIn", new: newAllIn });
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
          style={{
            color: vars.allIn ? "var(--super-win-bg)" : "var(--main-text)",
          }}
        />
        <button
          id="bet-button"
          onClick={onBetClick}
          ref={!vars.gameMode ? hardKey : null}
        >
          BET
        </button>
      </div>
      {error && <div id="error-message">{error}</div>}
    </>
  );
};

export default ClimbBetDiv;
