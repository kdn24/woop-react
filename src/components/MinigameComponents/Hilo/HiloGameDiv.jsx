import { useContext } from "react";
import { hiloVarsContext, hiloVarsDispatchContext } from "./Hilo";
import { StatsContext, StatsDispatchContext } from "../../../App";
import { roundTo } from "../../../App";

const HiloGameDiv = ({ resetGame, softKey }) => {
  const [vars, dispatch] = [
    useContext(hiloVarsContext),
    useContext(hiloVarsDispatchContext),
  ];
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  function onKeepClicked() {
    let score = stats.score;
    let newScore = score + vars.bet;

    statsDispatch({ type: "setScore", new: newScore });
    resetGame();
    dispatch({ type: "setGameMode", new: false });
  }

  return (
    <div id="game-div">
      <h1
        id="bet-display"
        style={{
          color: vars.allIn ? "var(--super-win-bg)" : "var(--main-text)",
        }}
      >
        {vars.bet}
      </h1>
      <button
        id="keep-button"
        onClick={onKeepClicked}
        disabled={vars.cards.length <= 1}
        ref={softKey}
      >
        KEEP
      </button>
    </div>
  );
};

export default HiloGameDiv;
