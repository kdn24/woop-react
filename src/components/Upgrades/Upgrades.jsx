import React from "react";
import "./Upgrades.css";
import ObjectiveCard from "./ObjectiveCard/ObjectiveCard";

const Upgrades = ({ setScreen }) => {
  function onStackClicked() {
    setScreen("stack");
  }

  function onShopClicked() {
    setScreen("shop");
  }

  function onHelpClicked() {
    setScreen("help");
  }

  return (
    <div id="upgrade-div">
      <ObjectiveCard type="big" />
      <div id="upgrade-buttons-div">
        <button id="stack-button" onClick={onStackClicked}>
          STACK
        </button>
        <button id="shop-button" onClick={onShopClicked}>
          SHOP
        </button>
        <button id="help-button" onClick={onHelpClicked}>
          HELP
        </button>
      </div>
    </div>
  );
};

export default Upgrades;
