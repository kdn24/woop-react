import { useContext, useState } from "react";
import {
  commaNumber,
  roundTo,
  StatsContext,
  StatsDispatchContext,
} from "../../../App";
import ShopCard from "./ShopCard";
import "./Shop.css";

const Shop = ({ setScreen }) => {
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [clickerIncreasePowerPrice, setClickerIncreasePowerPrice] = useState(
    localStorage.getItem("clickerIncreasePowerPrice") != null
      ? parseInt(localStorage.getItem("clickerIncreasePowerPrice"))
      : 100
  );
  const [clickerDoublePowerPrice, setClickerDoublePowerPrice] = useState(
    localStorage.getItem("clickerDoublePowerPrice") != null
      ? parseInt(localStorage.getItem("clickerDoublePowerPrice"))
      : 10000
  );

  function onExitClicked() {
    setScreen("");
  }

  function onIncreaseClickerPower() {
    statsDispatch({ type: "setClickerPower", new: stats.clickerPower + 0.01 });
    statsDispatch({ type: "decScore", decrement: clickerIncreasePowerPrice });

    let newPrice = clickerIncreasePowerPrice * 10;
    setClickerIncreasePowerPrice(newPrice);
    localStorage.setItem("clickerIncreasePowerPrice", newPrice);
  }

  function onDoubleClickerPower() {
    statsDispatch({
      type: "setClickerPower",
      new: roundTo(stats.clickerPower * 2, 2),
    });
    statsDispatch({ type: "decScore", decrement: clickerDoublePowerPrice });

    let newPrice = clickerDoublePowerPrice * 100;
    setClickerDoublePowerPrice(newPrice);
    localStorage.setItem("clickerDoublePowerPrice", newPrice);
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
        <h2 id="shop-money-label">{`$${stats.score.toLocaleString("fullwide", {
          minimumFractionDigits: 2,
        })}`}</h2>
        <div id="shop-cards-div">
          <ShopCard
            name={"Increase Clicker Power"}
            price={clickerIncreasePowerPrice}
            description={"Increase the power of the clicker by 0.01"}
            onBuy={onIncreaseClickerPower}
            disabled={clickerIncreasePowerPrice >= 1000000000000000}
          />
          <ShopCard
            name={"Double Clicker Power"}
            price={clickerDoublePowerPrice}
            description={"Double clicker power"}
            onBuy={onDoubleClickerPower}
            disabled={clickerDoublePowerPrice >= 10000000000000}
          />
          <ShopCard
            name="Mines"
            price={20}
            description="Get to play Mines, the funnest game of all time."
            onBuy={onMinesUpgrade}
            disabled={stats.unlockedGames.includes("mines")}
          />
          <ShopCard
            name="Blackjack"
            price={1000}
            description="Get to play Blackjack, the funnest game of all time."
            onBuy={onBlackjackUpgrade}
            disabled={stats.unlockedGames.includes("blackjack")}
          />
          <ShopCard
            name="Plinko"
            price={500}
            description="Get to play Plinko, the funnest game of all time."
            onBuy={onPlinkoUpgrade}
            disabled={stats.unlockedGames.includes("plinko")}
          />
          <ShopCard
            name="Hilo"
            price={100}
            description="Get to play Hilo, the funnest game of all time."
            onBuy={onHiloUpgrade}
            disabled={stats.unlockedGames.includes("hilo")}
          />
          <ShopCard
            name="Reset Clicker"
            price={0}
            description="Reset your clicker to 0.01 if you want to for whatever reason"
            onBuy={() => {
              statsDispatch({ type: "setClickerPower", new: 0.01 });
            }}
          />
        </div>
      </div>
    </>
  );
};

export default Shop;
