import { useEffect, useState, useContext } from "react";
import itemList from "./Items";
import ItemCard from "./ItemCard";
import { StatsContext, StatsDispatchContext } from "../../App";
import "./Stack.css";

const itemWidth = 50;
const initialCanvasHeight = 543;
const canvasWidth = 700;
const groundHeight = 40;

const Stack = ({ setStackScreen }) => {
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [stackedItems, setStackedItems] = useState([]);
  const [canvasHeight, setCanvasHeight] = useState(initialCanvasHeight);
  const [curY, setCurY] = useState(canvasHeight - 40);

  function drawGround(ctx) {
    let groundY = canvasHeight - 40;
    ctx.fillStyle = "green";
    ctx.fillRect(0, groundY, canvasWidth, canvasHeight);
  }

  function addItem(item) {
    // create new item
    let newCurY = curY;
    let imgHeight = itemWidth * item.dimensions;
    newCurY -= imgHeight;
    setStackedItems([
      ...stackedItems,
      { id: item.id, x: canvasWidth / 2 - itemWidth / 2, y: newCurY },
    ]);
    setCurY(newCurY);
  }

  function drawItems(ctx) {
    for (let idx = 0; idx < stackedItems.length; idx++) {
      let item = stackedItems[idx];
      let img = document.getElementById(item.id);
      ctx.drawImage(
        img,
        item.x,
        item.y,
        itemWidth,
        itemWidth * itemList[item.id].dimensions
      );
    }
  }

  function onExitClicked() {
    setStackScreen(false);
  }

  useEffect(() => {
    let canvas = document.getElementById("stack-canvas");
    canvas.width = 700;
    canvas.height = canvasHeight;
    let ctx = canvas.getContext("2d");
    drawGround(ctx);
    drawItems(ctx);
  }, [stackedItems]);

  return (
    <>
      <div id="stack-overlay"></div>
      <div id="stack-window">
        <button id="exit-button" onClick={onExitClicked}>
          Exit
        </button>
        <div hidden={true}>
          {stackedItems.map((item, idx) => (
            <img
              key={idx}
              id={item.id}
              src={`/itemImages/${item.id}.png`}
              alt={itemList[item.id].name}
            />
          ))}
        </div>
        <div id="stack-stats-div">
          <h1>{stats.score.toFixed(2)}</h1>
        </div>
        <div id="stack-board">
          <div id="store-div">
            {Object.keys(itemList).map((item) => (
              <ItemCard key={item} item={itemList[item]} addItem={addItem} />
            ))}
          </div>
          <div id="stack-canvas-div">
            <div>
              <canvas id="stack-canvas"></canvas>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Stack;
