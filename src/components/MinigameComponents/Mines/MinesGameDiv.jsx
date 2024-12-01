import { useContext } from "react";
import { minesVarsContext, minesVarsDispatchContext } from "../Mines/Mines";
import { updateValues } from "../../../App";

const MinesGameDiv = ({ resetGame }) => {
  const [vars, dispatch] = [
    useContext(minesVarsContext),
    useContext(minesVarsDispatchContext),
  ];

  function onKeepClicked() {
    let score = parseInt(localStorage.getItem("score") * 100) / 100;

    // add winnings to score
    let new_score = score + vars.bet;
    localStorage.setItem("score", new_score);
    updateValues();

    resetGame();

    // set to bet mode
    dispatch({ type: "setGameMode", new: false });
  }

  return (
    <div id="game-div">
      <h1 id="bet-display">{vars.bet}</h1>
      <button id="keep-button" onClick={onKeepClicked}>
        KEEP
      </button>
    </div>
  );
};

export default MinesGameDiv;
