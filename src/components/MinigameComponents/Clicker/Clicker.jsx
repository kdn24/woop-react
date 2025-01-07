import { useState, useEffect, useContext } from "react";
import "./Clicker.css";
import { StatsContext, StatsDispatchContext } from "../../../App";

const Clicker = () => {
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [shockwaves, setShockwaves] = useState([]);

  // Increment score handler and add particle
  const handleClick = (e) => {
    const newShockwave = {
      id: Date.now(),
    };

    setShockwaves((prev) => [...prev, newShockwave]);

    // Remove the shockwave after animation ends
    setTimeout(() => {
      setShockwaves((prev) =>
        prev.filter((shockwave) => shockwave.id !== newShockwave.id)
      );
    }, 600);

    statsDispatch({ type: "incScore", increment: stats.clickerPower });
  };

  return (
    <div id="clicker-game-div">
      <div id="clicker-div">
        <button id="clicker-button" onClick={handleClick}>
          {`+${stats.clickerPower.toLocaleString("fullWidth", { minimumFractionDigits: 2 })}`}
        </button>
        {shockwaves.map((shockwave) => (
          <div key={shockwave.id} className="shockwave"></div>
        ))}
      </div>
    </div>
  );
};

export default Clicker;
