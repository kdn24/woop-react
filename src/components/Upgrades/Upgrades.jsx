import React from "react";
import "./Upgrades.css";

const Upgrades = ({ setScreen }) => {
  function onStackClicked() {
    setScreen("stack");
  }

  function onShopClicked() {
    setScreen("shop");
  }

  return (
    <div id="upgrade-div">
      <button id="stack-button" onClick={onStackClicked}>
        STACK
      </button>
      <button id="shop-button" onClick={onShopClicked}>
        SHOP
      </button>
    </div>
  );
};

export default Upgrades;
