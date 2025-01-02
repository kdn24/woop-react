import { useContext } from "react";
import { climbVarsContext, climbVarsDispatchContext } from "./Climb";
import { StatsContext, StatsDispatchContext } from "../../../App";
import { roundTo } from "../../../App";

const ClimbGameDiv = (props) => {
  const [vars, dispatch] = [
    useContext(climbVarsContext),
    useContext(climbVarsDispatchContext),
  ];
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  function onKeepClicked() {
    let score = stats.score;

    // add winnings to score
    let newScore = score + vars.bet;

    statsDispatch({ type: "setScore", new: newScore });

    props.resetGame();

    dispatch({ type: "resetStepNum" });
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
      <button id="keep-button" onClick={onKeepClicked}>
        KEEP
      </button>
    </div>
  );
};

export default ClimbGameDiv;
