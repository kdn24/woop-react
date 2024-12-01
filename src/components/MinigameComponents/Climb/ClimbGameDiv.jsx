import { useContext } from "react";
import { climbVarsContext, climbVarsDispatchContext } from "./Climb";
import { updateValues, roundTo } from "../../../App";

const ClimbGameDiv = (props) => {
  const [vars, dispatch] = [
    useContext(climbVarsContext),
    useContext(climbVarsDispatchContext),
  ];

  function onKeepClicked() {
    let score = parseInt(localStorage.getItem("score") * 100) / 100;

    // add winnings to score
    let new_score = score + vars.bet;
    localStorage.setItem("score", new_score);
    updateValues();

    props.resetGame();

    dispatch({ type: "resetStepNum" });
    dispatch({ type: "setGameMode", new: false });
  }

  return (
    <div id="game-div">
      <h1 id="bet-display">{vars.bet.toFixed(2)}</h1>
      <button id="keep-button" onClick={onKeepClicked}>
        KEEP
      </button>
    </div>
  );
};

export default ClimbGameDiv;
