import { useEffect, useState, useContext } from "react";
import itemList from "./Items";
import ItemCard from "./ItemCard";
import { dailyItems } from "./DailyItems";
import {
  commaNumber,
  roundTo,
  StatsContext,
  StatsDispatchContext,
} from "../../../App";
import "./Stack.css";

const itemWidth = 50;
const initialCanvasHeight = 543;
const canvasWidth = 700;
const groundHeight = 40;

const Stack = ({ setScreen }) => {
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [stackIds, setStackIds] = useState(() => {
    const storedStack = localStorage.getItem("storedStack");
    return storedStack != [""] && storedStack != null
      ? storedStack.split(",")
      : [];
  });
  const [totalHeight, setTotalHeight] = useState(0);
  const [shopItems, setShopItems] = useState([]);

  // set screen to nothing
  function onExitClicked() {
    setScreen("");
  }

  // add new item to stackIds
  function addItem(id) {
    let newStack = [...stackIds, id];
    setStackIds(newStack);
  }

  // handle saving stack; calculate height
  useEffect(() => {
    // compress save stack to local storage
    localStorage.setItem("storedStack", stackIds.join(","));

    // calculate total height of stack
    let total = 0;
    stackIds.forEach((id) => {
      if (id != "ak1") {
        total += itemList[id].height / 2;
      }
    });
    total = Math.round(total / 12);
    setTotalHeight(total);
    statsDispatch({ type: "setStackHeight", new: total });

    // calculate total worth of stack
    let worth = 0;
    stackIds.forEach((id) => {
      if (id != "ak1") {
        worth += itemList[id].price;
      }
    });
    worth = statsDispatch({ type: "setStackWorth", new: worth });
  }, [stackIds]);

  // replace all ak1s with nothing
  useEffect(() => {
    let newStackIds = [];
    for (let i = 0; i < stackIds.length; i++) {
      if (stackIds[i] != "ak1") {
        newStackIds.push(stackIds[i]);
      }
    }
    setStackIds(newStackIds);

    let today = new Date();
    let dd = String(today.getDate()).padStart(2, "0");
    let mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0
    let yyyy = today.getFullYear();
    today = mm + "/" + dd + "/" + yyyy;

    setShopItems(dailyItems[today]);
  }, []);

  return (
    <>
      <div id="stack-overlay"></div>
      <div id="stack-window">
        <button id="exit-button" onClick={onExitClicked}>
          Exit
        </button>
        <div id="stack-stats-div">
          <h1>{`$${stats.score.toLocaleString("fullwide", {
            minimumFractionDigits: 2,
          })}`}</h1>
          <div id="stack-measurements-div">
            <h2 id="stack-height-display">{`${stats.stackHeight}ft`}</h2>
            <h2 id="stack-worth-display">{`$${stats.stackWorth}`}</h2>
          </div>
        </div>
        <div id="stack-board">
          <div id="store-div">
            <h2 id="store-label">Shop refreshes every day</h2>
            {shopItems.map((item) => (
              <ItemCard key={item} item={itemList[item]} addItem={addItem} />
            ))}
          </div>
          <div id="stack-display-div">
            <div id="stack-items-div">
              {stackIds.map((id, idx) => {
                let item = itemList[id];
                if (id == "ak1") return;
                return (
                  <img
                    key={idx}
                    id={id}
                    src={`/itemImages/${id}.png`}
                    alt={item.name}
                    width={isNaN(item.width) ? 5 : item.width.toString()}
                    height={isNaN(item.height) ? 5 : item.height.toString()}
                  />
                );
              })}
            </div>
            <div id="ground-div"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Stack;
