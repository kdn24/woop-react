import { useState, createContext, useEffect, useReducer, useRef } from "react";
import Header from "./components/Header/Header.jsx";
import Score from "./components/Score/Score.jsx";
import Upgrades from "./components/Upgrades/Upgrades.jsx";
import Main from "./components/Main/Main.jsx";
import Games from "./components/Games/Games.jsx";
import Stack from "./components/Upgrades/Stack/Stack.jsx";
import Shop from "./components/Upgrades/Shop/Shop.jsx";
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
  level: 0,
  hardKey: true,
  softKey: true,
  doubleKey: true,
  halfKey: true,
  maxkey: true,
};

const App = () => {
  const [stats, dispatch] = useReducer(StatsReducer, initialStats);
  const [screen, setScreen] = useState("");

  const statsRef = useRef(stats)

  useEffect(() => {
    statsRef.current = useRef(stats)
  }, [stats])

  useEffect(() => {
    setSkin(MidnightSkin);

    function onKeyUp(e) {
      let curStats = statsRef.current;
      if (e.key == "j") {
        dispatch({type: "hardKeyClick"})
      }
    }
    document.addEventListener('keyup', onKeyUp);

    // Don't forget to clean up
    return function cleanup() {
      document.removeEventListener('keyup', onKeyUp);
    }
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
    localStorage.setItem("xp", stats.xp);
  }, [stats.xp]);

  return (
    <StatsContext.Provider value={stats}>
      <StatsDispatchContext.Provider value={dispatch}>
        {screen == "stack" ? <Stack setScreen={setScreen} /> : null}
        {screen == "shop" ? <Shop setScreen={setScreen} /> : null}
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
