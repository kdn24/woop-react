import { useState, useEffect, useContext } from "react";
import "./Clicker.css";
import { StatsContext, StatsDispatchContext } from "../../../App";

const Clicker = () => {
  const [clickerPower, setClickerPower] = useState(0.01);
  const [stats, dispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  // Increment score handler
  function handleClick() {
    dispatch({ type: "incScore", increment: clickerPower });
  }

  return (
    <div id="clicker-div">
      <button id="clicker-button" onClick={handleClick}>
        {`+${clickerPower}`}
      </button>
    </div>
  );
};

export default Clicker;
