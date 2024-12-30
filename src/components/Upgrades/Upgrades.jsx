import React from "react";
import "./Upgrades.css";

const Upgrades = ({ setStackScreen }) => {
  function onStackClicked() {
    setStackScreen(true);
  }

  return (
    <div id="upgrade-div">
      <button id="stack-button" onClick={onStackClicked}>
        STACK
      </button>
    </div>
  );
};

export default Upgrades;
