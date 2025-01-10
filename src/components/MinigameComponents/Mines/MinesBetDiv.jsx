import { useContext, useEffect, useState } from "react";
import { minesVarsContext, minesVarsDispatchContext } from "./Mines";
import { roundTo, StatsContext, StatsDispatchContext } from "../../../App";

const MinesBetDiv = ({
  maxMines = 24,
  placeMines,
  calculateMulti,
  hardKey,
  doubleKey,
  halfKey,
  maxKey,
}) => {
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

  const [error, setError] = useState("");

  function onDoubleClick() {
    const newValue = Math.min(initialBet * 2, stats.score);
    setInitialBet(roundTo(newValue, 2));
  }

  function onHalfClick() {
    setInitialBet((prevBet) => Math.floor(prevBet * 0.5 * 100) / 100);
  }

  function onMaxClick() {
    setInitialBet(stats.score);
  }

  function onBetInputChange(e) {
    setInitialBet(() => {
      if (e.target.value.toString() == "") {
        return "";
      }
      return roundTo(parseFloat(e.target.value), 2);
    });
  }

  const onMineInputChange = (e) => {
    if (isNaN(e.target.value)) return;
    let value = parseInt(e.target.value);
    value = Math.min(24, value);
    value = Math.max(1, value);
    setInitialMineCount(value);
  };

  const onBetClicked = () => {
    const bet = initialBet;
    let score = stats.score;

    if (
      initialMineCount == null ||
      bet == null ||
      initialMineCount == "" ||
      bet == "" ||
      isNaN(initialMineCount)
    ) {
      setError("Fill all boxes");
      return;
    }

    if (bet < 0) {
      setError("No Negative Bets");
      return;
    }

    if (bet > score) {
      setError("No Overbetting");
      return;
    } // Prevent overbetting

    score = roundTo(score - bet, 2);

    dispatch({ type: "setBet", new: bet });
    statsDispatch({ type: "setScore", new: score });

    dispatch({ type: "setGameMode", new: true });
    dispatch({ type: "setMineCount", new: initialMineCount });

    placeMines();
  };

  useEffect(() => {
    if (initialBet == stats.score) {
      dispatch({ type: "setAllIn", new: true });
    } else {
      dispatch({ type: "setAllIn", new: false });
    }

    if (initialBet == "") {
      localStorage.setItem("initialBet", "");
      return;
    }
    localStorage.setItem("initialBet", initialBet);
  }, [initialBet]);

  useEffect(() => {
    dispatch({ type: "setMineCount", new: initialMineCount });
    localStorage.setItem("initialMineCount", initialMineCount);
  }, [initialMineCount]);

  return (
    <>
      <div id="bet-div">
        <button className="bet-multi" onClick={onDoubleClick} ref={doubleKey}>
          2x
        </button>
        <button className="bet-multi" onClick={onHalfClick} ref={halfKey}>
          0.5x
        </button>
        <button className="bet-multi" onClick={onMaxClick} ref={maxKey}>
          MAX
        </button>
        <input
          type="number"
          id="bet-input"
          onChange={onBetInputChange}
          value={initialBet}
          style={{
            color: vars.allIn ? "var(--super-win-bg)" : "var(--main-text)",
          }}
        />
        <input
          type="number"
          id="mine-input"
          onChange={onMineInputChange}
          value={initialMineCount}
          min={1}
          max={maxMines}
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

export default MinesBetDiv;
