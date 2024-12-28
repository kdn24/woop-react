import {
  useReducer,
  createContext,
  useEffect,
  useState,
  useContext,
} from "react";
import PlinkoBetDiv from "./PlinkoBetDiv";
import { StatsContext, StatsDispatchContext } from "../../../App";
import "./Plinko.css";

const initialPlinkoVars = {
  bet: 10,
  gameMode: false,
};
const timeBetweenFrames = 25;
const xSpacing = 30;
const ySpacing = 34;
const slotToMulti = {
  1: 20,
  2: 5,
  3: 1.3,
  4: 0.7,
  5: 0.5,
  6: 0.7,
  7: 1.3,
  8: 5,
  9: 20,
};

export const plinkoVarsContext = createContext();
export const plinkoVarsDispatchContext = createContext();

function plinkoGameReducer(vars, action) {
  switch (action.type) {
    case "setBet":
      return { ...vars, bet: action.new };
    case "setGameMode":
      return { ...vars, gameMode: action.new };
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

const Plinko = () => {
  const [vars, dispatch] = useReducer(plinkoGameReducer, initialPlinkoVars);
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [ticker, setTicker] = useState(true);
  const [ticking, setTicking] = useState(true);
  const [pegList, setPegList] = useState();
  const [ballList, setBallList] = useState({});
  const [slotStatus, setSlotStatus] = useState(Array(9).fill(false));

  function startGame() {}

  function tickerTick(lastTick = false) {
    setTicker(!lastTick);
    if (ticking) {
      setTimeout(() => {
        tickerTick(!lastTick);
      }, timeBetweenFrames);
    }
  }

  function resetGame() {
    console.log("reset that shit");
  }

  function renderPegs(ctx) {
    // CENTER: 150, 150
    let rowCounts = [3, 4, 5, 6, 7, 8, 9, 10];
    let newPegList = [];
    let rowStart = 150 - xSpacing;
    let pointer = [rowStart, 25];
    for (let count of rowCounts) {
      pointer[0] = rowStart;
      for (let i = 0; i < count; i++) {
        drawPeg(ctx, pointer[0], pointer[1]);
        pointer[0] += xSpacing;
        newPegList.push([...pointer]);
      }
      pointer[1] += ySpacing;
      rowStart -= Math.round(xSpacing / 2);
    }
    setPegList(newPegList);
  }

  function drawPeg(ctx, x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, 2 * Math.PI);
    ctx.fillStyle = getComputedStyle(root).getPropertyValue("--button-bg");
    ctx.fill();
    ctx.closePath();
  }

  function createBall(spot, id, color, value) {
    let startPos = [null, 8];
    startPos[0] = spot == 1 ? 150 - xSpacing / 2 : 150 + xSpacing / 2;

    let newBallList = ballList;
    newBallList[id] = {
      x: startPos[0],
      y: startPos[1],
      xVel: 0,
      yVel: -1,
      value: value,
      color: color,
      curLayer: 1,
    };
  }

  function drawBall(ctx, ball) {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, 6, 0, 2 * Math.PI);
    ctx.fillStyle = ball.color;
    ctx.fill();
    ctx.closePath();
  }

  function drawBalls(ctx, list) {
    for (let [id, ball] of Object.entries(list)) {
      drawBall(ctx, ball);
    }
  }

  function spawnBall(value) {
    let randSpot = Math.ceil(Math.random() * 2);
    let randId = "";
    for (let i = 0; i < 5; i++) {
      randId = randId + Math.floor(Math.random() * 10).toString();
    }
    const colors = ["red", "orange", "yellow", "green", "blue", "purple"];
    let randColor = colors[Math.floor(Math.random() * 6)];
    randColor = "white";

    createBall(randSpot, randId, randColor, value);
  }

  function applyMovement(ctx, ball, id) {
    const xBounce = 3;
    const yBounce = 2.5;
    const yStart = 50;

    // Y movement
    ball.y -= ball.yVel;
    ball.yVel -= 0.8;
    // X movement
    ball.x -= ball.xVel;
    let randDirection = Math.round(Math.random()) * 2 - 1;
    ball.xVel *= 0.8;
    // On collision
    if (ball.y > yStart + ySpacing * (ball.curLayer - 1)) {
      ball.y = yStart + yBounce + ySpacing * (ball.curLayer - 1);
      ball.yVel = yBounce;
      ball.xVel = randDirection * xBounce;
      ball.curLayer += 1;
    }
    // On slot
    let slotNum = null;
    if (ball.y >= 275) {
      let pointer = 240;
      let relativeX = ball.x - 45;
      while (pointer > relativeX) {
        pointer -= 30;
      }
      slotNum = pointer / 30 + 2;
      slotStatus[slotNum] = true;
      setTimeout(() => {
        slotStatus[slotNum] = false;
      }, 50);

      let newValue = ball.value * slotToMulti[slotNum];
      let newScore = stats.score + newValue;
      statsDispatch({ type: "setScore", new: newScore });
      delete ballList[id];
    }
  }

  useEffect(() => {
    setTicking(true);
    tickerTick();
  }, []);

  // Always updating
  useEffect(() => {
    let canvas = document.getElementById("canv");
    canvas.width = 300;
    canvas.height = 270;
    let ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    renderPegs(ctx);
    for (let [id, ball] of Object.entries(ballList)) {
      applyMovement(ctx, ball, id);
    }
    drawBalls(ctx, ballList);
  }, [ticker]);

  return (
    <plinkoVarsContext.Provider value={vars}>
      <plinkoVarsDispatchContext.Provider value={dispatch}>
        <div id="plinko-board">
          <canvas id="canv"></canvas>
          <div id="slot-div">
            {Array(9)
              .fill()
              .map((_, idx) => (
                <div
                  className={`slot slot-${idx + 1}${
                    slotStatus[idx + 1] ? "flash" : ""
                  }`}
                  key={idx}
                >
                  <h3>{`${slotToMulti[idx + 1]}x`}</h3>
                </div>
              ))}
          </div>
        </div>
        <PlinkoBetDiv spawnBall={spawnBall} />
      </plinkoVarsDispatchContext.Provider>
    </plinkoVarsContext.Provider>
  );
};

export default Plinko;
