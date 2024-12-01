import React from "react";
import "./Upgrades.css";

function onLevelUpClicked() {
  console.log("uurr");
}

function onRebirthClicked() {
  console.log("hellur");
}

const Upgrades = () => {
  return (
    <div id="upgrade-div">
      <button id="power-upg" onClick={onLevelUpClicked}>
        LEVEL UP
        <br />
        100
      </button>
      <button id="rebirth-button" onClick={onRebirthClicked} disabled={true}>
        REBIRTH
        <br />
        80 levels
      </button>
    </div>
  );
};

export default Upgrades;
