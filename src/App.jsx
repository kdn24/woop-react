import { useState, createContext, useEffect } from "react";
import Header from "./components/Header/Header.jsx";
import StatsDiv from "./components/Stats/Stats.jsx";
import Upgrades from "./components/Upgrades/Upgrades.jsx";
import Main from "./components/Main/Main.jsx";
import Games from "./components/Games/Games.jsx";
import { BasicSkin } from "./assets/BasicSkin.jsx";
import { MidnightSkin } from "./assets/MidnightSkin.jsx";

export function updateValues() {
  let level = localStorage.getItem("level");
  let rebirth = localStorage.getItem("rebirth");
  let score = localStorage.getItem("score");
  let cost = localStorage.getItem("cost");

  // update stats display
  document.getElementById("level-display").innerText =
    "Level:" + level.toString();
  document.getElementById("rebirth-display").innerText =
    "Rebirth:" + rebirth.toString();
  document.getElementById("score-display").innerText =
    "$" + commaNumber(score.toString());

  // enable upgrade button
  const upgrade_button = document.getElementById("power-upg");
  if (score >= cost) {
    upgrade_button.disabled = false;
  } else {
    upgrade_button.disabled = true;
  }
  upgrade_button.innerText = "LEVEL UP\n" + cost.toString();

  // enable unlocked games
  if (rebirth >= 1) {
    // unlock MINES
    document.getElementById("mines-mg-button").disabled = false;
    document.getElementById("mines-mg-button").innerText = "MINES";
    if (rebirth >= 3) {
      // unlock BLACKJACK
      document.getElementById("blackjack-mg-button").disabled = false;
      document.getElementById("blackjack-mg-button").innerText = "BLACKJACK";
      if (rebirth >= 8) {
        // unlock BOMB
        document.getElementById("bomb-mg-button").innerText = "BOMB";
        document.getElementById("bomb-mg-button").disabled = false;
      }
    }
  }
}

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

function initializeValues(init_level, init_rebirth, init_score, init_cost) {
  localStorage.setItem("level", init_level);
  localStorage.setItem("rebirth", init_rebirth);
  localStorage.setItem("score", init_score);
  localStorage.setItem("cost", init_cost);
}

export const Context = createContext();

const App = () => {
  const [curGame, setCurGame] = useState("mines");

  useEffect(() => {
    initializeValues(1, 0, 1000, 80);
    setTimeout(updateValues, 50);
    setSkin(MidnightSkin);
  }, []);

  return (
    <Context.Provider value={{ curGame, setCurGame }}>
      <Header></Header>
      <StatsDiv></StatsDiv>
      <div id="game-board">
        <Upgrades></Upgrades>
        <Main></Main>
        <Games></Games>
      </div>
    </Context.Provider>
  );
};

export default App;
