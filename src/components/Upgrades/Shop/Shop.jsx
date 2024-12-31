import { useContext } from "react";
import { StatsContext, StatsDispatchContext } from "../../../App";
import ShopCard from "./ShopCard";
import "./Shop.css";

const Shop = ({ setScreen }) => {
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  function onExitClicked() {
    setScreen("");
  }

  function onClickerUpgrade() {
    console.log("Clicked on Clicker Upgrade");
  }

  function onMinesUpgrade() {
    statsDispatch({ type: "unlockGame", new: "mines" });
    statsDispatch({ type: "decScore", decrement: 20 });
  }

  function onBlackjackUpgrade() {
    statsDispatch({ type: "unlockGame", new: "blackjack" });
    statsDispatch({ type: "decScore", decrement: 1000 });
  }

  function onPlinkoUpgrade() {
    statsDispatch({ type: "unlockGame", new: "plinko" });
    statsDispatch({ type: "decScore", decrement: 500 });
  }

  function onHiloUpgrade() {
    statsDispatch({ type: "unlockGame", new: "hilo" });
    statsDispatch({ type: "decScore", decrement: 50 });
  }

  return (
    <>
      <div id="shop-overlay"></div>
      <div id="shop-window">
        <button id="shop-exit-button" onClick={onExitClicked}>
          Exit
        </button>
        <h2 id="shop-money-label">{`$${stats.score.toFixed(2)}`}</h2>
        <div id="shop-cards-div">
          <ShopCard
            name="Mines"
            price={20}
            description="Get to play Mines, the funnest game of all time."
            onBuy={onMinesUpgrade}
          />
          <ShopCard
            name="Blackjack"
            price={1000}
            description="Get to play Blackjack, the funnest game of all time."
            onBuy={onBlackjackUpgrade}
          />
          <ShopCard
            name="Plinko"
            price={500}
            description="Get to play Plinko, the funnest game of all time."
            onBuy={onPlinkoUpgrade}
          />
          <ShopCard
            name="Hilo"
            price={100}
            description="Get to play Mines, the funnest game of all time."
            onBuy={onHiloUpgrade}
          />
        </div>
      </div>
    </>
  );
};

export default Shop;
