import { useContext, useState, useEffect } from "react";
import {
  blackjackVarsContext,
  blackjackVarsDispatchContext,
} from "./Blackjack";
import { roundTo, StatsContext, StatsDispatchContext } from "../../../App";

const BlackjackBetDiv = ({
  startGame,
  hardKey,
  doubleKey,
  halfKey,
  maxKey,
}) => {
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
  const [error, setError] = useState("");

  function onDoubleClick() {
    const score = parseFloat(localStorage.getItem("score")) || 0;
    const newValue = Math.min(initialBet * 2, score);
    setInitialBet(roundTo(newValue, 2));
  }

  function onHalfClick() {
    setInitialBet((prevBet) => Math.floor(prevBet * 0.5 * 100) / 100);
  }

  function onMaxClick() {
    setInitialBet(stats.score);
  }

  function onBetInputChange(event) {
    setInitialBet(() => {
      if (event.target.value == null) {
        return "";
      }
      if (event.target.value < 0) {
        return 0;
      }
      return roundTo(parseFloat(event.target.value), 2);
    });
  }

  // updates bet, gameMode, and starts the game
  function onBetClicked() {
    startGame();

    const bet = initialBet;
    const score = stats.score;

    if (bet == "" || isNaN(bet)) {
      setError("Fill all boxes");
      return;
    }

    if (bet > score) {
      setError("No Overbetting");
      return;
    } // Prevent overbetting

    if (bet.toString().includes("-")) {
      setError("No negative bets");
      return;
    }

    let newScore = roundTo(score - bet, 2);

    statsDispatch({ type: "setScore", new: newScore });
    dispatch({ type: "setBet", new: bet });

    dispatch({ type: "setGameMode", new: true });
  }

  // set localstorage initial bet on change
  useEffect(() => {
    if (initialBet == stats.score) {
      dispatch({ type: "setAllIn", new: true });
    } else {
      dispatch({ type: "setAllIn", new: false });
    }
    localStorage.setItem("initialBet", initialBet);
  }, [initialBet]);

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
          onChange={onBetInputChange}
          value={initialBet}
          style={{
            color: vars.allIn ? "var(--super-win-bg)" : "var(--main-text)",
          }}
        />
        <button
          id="bet-button"
          onClick={onBetClicked}
          ref={!vars.gameMode ? hardKey : null}
        >
          BET
        </button>
      </div>
      {error && <div id="error-message">{error}</div>}
    </>
  );
};

export default BlackjackBetDiv;
