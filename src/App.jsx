import { useState, createContext, useEffect, useReducer } from "react";
import Header from "./components/Header/Header.jsx";
import StatsDiv from "./components/Stats/Stats.jsx";
import Upgrades from "./components/Upgrades/Upgrades.jsx";
import Main from "./components/Main/Main.jsx";
import Games from "./components/Games/Games.jsx";
import Stack from "./components/Upgrades/Stack.jsx";
import { BasicSkin } from "./assets/BasicSkin.jsx";
import { MidnightSkin } from "./assets/MidnightSkin.jsx";
import { StatsReducer } from "./StatsReducer.jsx";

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
  curGame: "hilo",
};

const App = () => {
  const [stats, dispatch] = useReducer(StatsReducer, initialStats);
  const [stackScreen, setStackScreen] = useState(false);

  useEffect(() => {
    setSkin(MidnightSkin);
  }, []);

  useEffect(() => {
    localStorage.setItem("score", stats.score);
  }, [stats]);

  return (
    <StatsContext.Provider value={stats}>
      <StatsDispatchContext.Provider value={dispatch}>
        <Header></Header>
        {stackScreen ? <Stack setStackScreen={setStackScreen} /> : null}
        <StatsDiv></StatsDiv>
        <div id="game-board">
          <Upgrades setStackScreen={setStackScreen}></Upgrades>
          <Main></Main>
          <Games></Games>
        </div>
      </StatsDispatchContext.Provider>
    </StatsContext.Provider>
  );
};

export default App;
