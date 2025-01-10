import { useContext } from "react";
import { minesVarsContext, minesVarsDispatchContext } from "../Mines/Mines";
import { StatsContext, StatsDispatchContext } from "../../../App";

const MinesGameDiv = ({ resetGame, softKey }) => {
  const [vars, dispatch] = [
    useContext(minesVarsContext),
    useContext(minesVarsDispatchContext),
  ];
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  function onKeepClicked() {
    let score = parseInt(localStorage.getItem("score") * 100) / 100;

    // add winnings to score
    let newScore = score + vars.bet;

    statsDispatch({ type: "setScore", new: newScore });

    resetGame();

    // set to bet mode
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
        {vars.bet.toFixed(2)}
      </h1>
      <button id="keep-button" onClick={onKeepClicked} ref={softKey}>
        KEEP
      </button>
    </div>
  );
};

export default MinesGameDiv;
