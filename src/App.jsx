import { useState, createContext, useEffect, useReducer, useRef } from "react";
import Header from "./components/Header/Header.jsx";
import Score from "./components/Score/Score.jsx";
import Upgrades from "./components/Upgrades/Upgrades.jsx";
import Main from "./components/Main/Main.jsx";
import Games from "./components/Games/Games.jsx";
import Stack from "./components/Upgrades/Stack/Stack.jsx";
import Shop from "./components/Upgrades/Shop/Shop.jsx";
import Help from "./components/Upgrades/Help/Help.jsx";
import itemList from "./components/Upgrades/Stack/Items.jsx";
import Stats from "./components/Stats/Stats.jsx";
import LevelDisplay from "./components/LevelDisplay/LevelDisplay.jsx";
import { BasicSkin } from "./assets/BasicSkin.jsx";
import { MidnightSkin } from "./assets/MidnightSkin.jsx";
import { StatsReducer } from "./StatsReducer.jsx";

const easyModeThreshold = 2500;

export function commaNumber(num_str) {
  let comma_str = num_str;

  // round in case of weird numbers
  let num = parseFloat(num_str).toFixed(2);
  comma_str = num.toString();

  let pointer = comma_str.length;

  // add decimal places
  if (comma_str.indexOf(".") == -1) {
    comma_str = `${comma_str}.00`;
  } else if (comma_str.indexOf(".") + 2 == comma_str.length) {
    comma_str = `${comma_str}0`;
  }
  pointer -= 3;

  while (pointer - 3 > 0) {
    pointer -= 3;
    comma_str =
      comma_str.slice(0, pointer) +
      "," +
      comma_str.slice(pointer, comma_str.length);
  }

  return comma_str;
}

export function roundTo(num, places) {
  let new_num;
  let multi = 10 ** places;
  new_num = Math.round(num * multi) / multi;
  return new_num;
}

export function setSkin(skin) {
  let root = document.documentElement;

  for (let [key, value] of Object.entries(skin)) {
    root.style.setProperty("--" + key, value);
  }
}

export const StatsContext = createContext();
export const StatsDispatchContext = createContext();

const initialStats = {
  score: roundTo(parseFloat(localStorage.getItem("score")) || 0, 2),
  curGame: "clicker",
  easyMode: true,
  unlockedGames: localStorage.getItem("unlockedGames")
    ? localStorage.getItem("unlockedGames").split(",")
    : ["clicker", "climb"],
  clickerPower:
    localStorage.getItem("clickerPower") != null
      ? parseFloat(localStorage.getItem("clickerPower"))
      : 0.01,
  xp:
    localStorage.getItem("xp") != null
      ? parseFloat(localStorage.getItem("xp"))
      : 0,
  level:
    localStorage.getItem("curObjective") != null
      ? parseInt(localStorage.getItem("curObjective")) + 1
      : 1,
  curObjective:
    localStorage.getItem("curObjective") != null
      ? parseInt(localStorage.getItem("curObjective"))
      : 0,
  stackHeight: 0,
  stackWorth: 0,
  climbSuperWins:
    localStorage.getItem("climbSuperWins") != null
      ? parseInt(localStorage.getItem("climbSuperWins"))
      : 0,
  minesWins:
    localStorage.getItem("minesWins") != null
      ? parseInt(localStorage.getItem("minesWins"))
      : 0,
  blackjackWins:
    localStorage.getItem("blackjackWins") != null
      ? parseInt(localStorage.getItem("blackjackWins"))
      : 0,
  plinkoSuperWins:
    localStorage.getItem("plinkoSuperWins") != null
      ? parseInt(localStorage.getItem("plinkoSuperWins"))
      : 0,
  hiloCardBest:
    localStorage.getItem("hiloCardBest") != null
      ? parseInt(localStorage.getItem("hiloCardBest"))
      : 0,
};

const App = () => {
  const [stats, dispatch] = useReducer(StatsReducer, initialStats);
  const [screen, setScreen] = useState("");
  const [stackIds, setStackIds] = useState(() => {
    const storedStack = localStorage.getItem("storedStack");
    return storedStack != [""] && storedStack != null
      ? storedStack.split(",")
      : [];
  });

  const curStats = useRef(stats);

  useEffect(() => {
    curStats.current = stats;
  }, [stats]);

  // set skin; calculate height and worth of stack
  useEffect(() => {
    setSkin(MidnightSkin);

    // calculate total height of stack
    let total = 0;
    stackIds.forEach((id) => {
      if (id != "ak1") {
        total += itemList[id].height / 2;
      }
    });
    total = Math.round(total / 12);
    dispatch({ type: "setStackHeight", new: total });

    // calculate total worth of stack
    let worth = 0;
    stackIds.forEach((id) => {
      if (id != "ak1") {
        worth += itemList[id].price;
      }
    });
    dispatch({ type: "setStackWorth", new: worth });
  }, []);

  useEffect(() => {
    localStorage.setItem("unlockedGames", stats.unlockedGames);
  }, [stats.unlockedGames]);

  useEffect(() => {
    let newScore = roundTo(stats.score, 2);
    dispatch({ type: "setScore", new: newScore });
    localStorage.setItem("score", stats.score);

    if (stats.score > easyModeThreshold) {
      dispatch({ type: "setEasyMode", new: false });
    } else {
      dispatch({ type: "setEasyMode", new: true });
    }
  }, [stats.score]);

  useEffect(() => {
    localStorage.setItem("clickerPower", stats.clickerPower);
  }, [stats.clickerPower]);

  useEffect(() => {
    localStorage.setItem("curObjective", stats.curObjective);
  }, [stats.curObjective]);

  useEffect(() => {
    localStorage.setItem("climbSuperWins", stats.climbSuperWins);
  }, [stats.climbSuperWins]);

  useEffect(() => {
    localStorage.setItem("minesWins", stats.minesWins);
  }, [stats.minesWins]);

  useEffect(() => {
    localStorage.setItem("blackjackWins", stats.blackjackWins);
  }, [stats.blackjackWins]);

  useEffect(() => {
    localStorage.setItem("plinkoSuperWins", stats.plinkoSuperWins);
  }, [stats.plinkoSuperWins]);

  useEffect(() => {
    localStorage.setItem("hiloCardBest", stats.hiloCardBest);
  }, [stats.hiloCardBest]);

  return (
    <StatsContext.Provider value={stats}>
      <StatsDispatchContext.Provider value={dispatch}>
        {screen == "stack" ? <Stack setScreen={setScreen} /> : null}
        {screen == "shop" ? <Shop setScreen={setScreen} /> : null}
        {screen == "help" ? <Help setScreen={setScreen} /> : null}
        <Score></Score>
        <div id="game-board">
          <Upgrades setScreen={setScreen}></Upgrades>
          <Main></Main>
          <Games></Games>
        </div>
      </StatsDispatchContext.Provider>
    </StatsContext.Provider>
  );
};

export default App;
