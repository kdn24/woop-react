import { useState, useEffect } from "react";
import "./Clicker.css";
import { updateValues } from "../../../App";

const Clicker = () => {
  const [score, setScore] = useState(() => {
    // Initialize score from localStorage or default to 0
    const savedScore = localStorage.getItem("score");
    return savedScore ? parseFloat(savedScore) : 0;
  });

  // Update localStorage whenever the score changes
  useEffect(() => {
    localStorage.setItem("score", score);
    updateValues();
  }, [score]);

  // Increment score handler
  const handleClick = () => {
    setScore((prevScore) => parseFloat((prevScore + 0.01).toFixed(2)));
  };

  return (
    <div>
      <button id="clicker-button" onClick={handleClick}>
        +0.01
      </button>
    </div>
  );
};

export default Clicker;
