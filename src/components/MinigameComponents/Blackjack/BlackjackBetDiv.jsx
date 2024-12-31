import { useContext, useState, useEffect } from "react";
import {
  blackjackVarsContext,
  blackjackVarsDispatchContext,
} from "./Blackjack";
import { roundTo, StatsContext, StatsDispatchContext } from "../../../App";

const BlackjackBetDiv = ({ startGame }) => {
  const [vars, dispatch] = [
    useContext(blackjackVarsContext),
    useContext(blackjackVarsDispatchContext),
  ];
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  const [initialBet, setInitialBet] = useState(() => {
    const storedBet = parseFloat(localStorage.getItem("initialBet"));
    return isNaN(storedBet) ? 50 : roundTo(storedBet, 2);
  });

  function onDoubleClick() {
    const score = parseFloat(localStorage.getItem("score")) || 0;
    const newValue = Math.min(initialBet * 2, score);
    setInitialBet(roundTo(newValue, 2));
  }

  function onHalfClick() {
    setInitialBet((prevBet) => Math.floor(prevBet * 0.5 * 100) / 100);
  }

  function onBetInputChange(event) {
    const value = Math.max(0, parseFloat(event.target.value) || 0);
    setInitialBet(roundTo(value, 2));
  }

  // updates bet, gameMode, and starts the game
  function onBetClicked() {
    startGame();

    const bet = initialBet;
    const score = stats.score;

    if (bet > score) return; // Prevent overbetting

    let newScore = roundTo(score - bet, 2);

    statsDispatch({ type: "setScore", new: newScore });
    dispatch({ type: "setBet", new: bet });

    dispatch({ type: "setGameMode", new: true });
  }

  // set localstorage initial bet on change
  useEffect(() => {
    localStorage.setItem("initialBet", initialBet);
  }, [initialBet]);

  return (
    <>
      <div id="bet-div">
        <div>
          <button className="bet-multi" onClick={onDoubleClick}>
            2x
          </button>
          <button className="bet-multi" onClick={onHalfClick}>
            0.5x
          </button>
        </div>
        <input
          type="number"
          id="bet-input"
          onChange={onBetInputChange}
          value={initialBet.toFixed(2)}
        />
        <button id="bet-button" onClick={onBetClicked}>
          BET
        </button>
      </div>
    </>
  );
};

export default BlackjackBetDiv;
