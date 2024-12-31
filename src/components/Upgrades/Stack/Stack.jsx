import { useEffect, useState, useContext } from "react";
import itemList from "./Items";
import ItemCard from "./ItemCard";
import { roundTo, StatsContext, StatsDispatchContext } from "../../../App";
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

  function onExitClicked() {
    setScreen("");
  }

  function addItem(id) {
    let item = itemList[id];
    let newStack = [...stackIds, id];
    setStackIds(newStack);
  }

  useEffect(() => {
    // compress save stack to local storage
    localStorage.setItem("storedStack", stackIds.join(","));

    // calculate total height of stack
    let total = 0;
    stackIds.forEach((id) => {
      total += itemList[id].height / 2;
    });
    total = Math.round(total / 12);
    setTotalHeight(total);
  }, [stackIds]);

  useEffect(() => {
    setStackIds([]);
  }, []);

  return (
    <>
      <div id="stack-overlay"></div>
      <div id="stack-window">
        <button id="exit-button" onClick={onExitClicked}>
          Exit
        </button>
        <div id="stack-stats-div">
          <h1>{stats.score.toFixed(2)}</h1>
          <h2>{`${totalHeight}ft`}</h2>
        </div>
        <div id="stack-board">
          <div id="store-div">
            <h3 id="store-label">Shop refreshes every day</h3>
            {Object.keys(itemList).map((item) => (
              <ItemCard key={item} item={itemList[item]} addItem={addItem} />
            ))}
          </div>
          <div id="stack-display-div">
            <div id="stack-items-div">
              {stackIds.map((id, idx) => {
                let item = itemList[id];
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
