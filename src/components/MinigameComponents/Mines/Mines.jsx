import {
  createContext,
  useReducer,
  useEffect,
  useState,
  useContext,
  useRef,
} from "react";
import { StatsContext, StatsDispatchContext } from "../../../App";
import MinesBetDiv from "./MinesBetDiv";
import MinesGameDiv from "./MinesGameDiv";
import "./Mines.css";
import { roundTo } from "../../../App";
import { use } from "react";

// declare reducer variables
const initialMinesVars = {
  mineCount: 5,
  bet: 10,
  gameMode: false,
  allIn: false,
};

export const minesVarsContext = createContext();
export const minesVarsDispatchContext = createContext();

function minesReducer(vars, action) {
  switch (action.type) {
    case "setBet":
      return { ...vars, bet: action.new };
    case "setGameMode":
      return { ...vars, gameMode: action.new };
    case "setMineCount":
      return { ...vars, mineCount: action.new };
    case "setAllIn":
      return { ...vars, allIn: action.new };
  }
}

const Mines = () => {
  const [vars, dispatch] = useReducer(minesReducer, initialMinesVars);
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [mineList, setMineList] = useState();
  const [clickedTiles, setClickedTiles] = useState([]);
  const [tileStatus, setTileStatus] = useState(Array(25).fill(""));
  const [gameOver, setGameOver] = useState(false);
  const minesToMulti = stats.easyMode
    ? {
        1: 1.1,
        2: 1.15,
        3: 1.2,
        4: 1.4,
        5: 1.5,
        6: 1.4,
        7: 1.5,
        8: 1.7,
        9: 1.9,
        10: 2,
        11: 2.2,
        12: 2.4,
        13: 2.6,
        14: 2.9,
        15: 3.2,
        16: 3.6,
        17: 3.9,
        18: 4.4,
        19: 5.2,
        20: 5.8,
        21: 7.2,
        22: 9.6,
        23: 14,
        24: 28,
      }
    : {
        1: 1.042,
        2: 1.09,
        3: 1.14,
        4: 1.2,
        5: 1.25,
        6: 1.32,
        7: 1.39,
        8: 1.48,
        9: 1.57,
        10: 1.67,
        11: 1.79,
        12: 1.93,
        13: 2.09,
        14: 2.28,
        15: 2.5,
        16: 2.78,
        17: 3.13,
        18: 3.58,
        19: 4.17,
        20: 5.01,
        21: 6.3,
        22: 8.4,
        23: 12.5,
        24: 25,
      };
  const multiplierOffset = 1.05;
  const allInBonus = 1.25;

  const [curTile, setCurTile] = useState(0);
  const hardKeyRef = useRef();
  const softKeyRef = useRef();
  const doubleKeyRef = useRef();
  const halfKeyRef = useRef();
  const maxKeyRef = useRef();

  // create array of increasing numbers for the number of mines
  let mineNumbers = Array.from(Array(25).keys());

  function placeMines() {
    let mine_tiles = [];
    for (let i = 0; i < vars.mineCount; i++) {
      let rand_tile_num = Math.floor(Math.random() * 25);
      // keep cycling if already chosen
      while (mine_tiles.includes(`tile-${rand_tile_num}`)) {
        rand_tile_num = Math.floor(Math.random() * 25);
      }
      mine_tiles.push(`tile-${rand_tile_num}`);
    }
    setMineList(mine_tiles);
  }

  function onTileCLicked(tile_num) {
    let tile_id = `tile-${tile_num}`;

    // add this tile to clickedTiles
    let newClickedTiles = [...clickedTiles, tile_id];
    setClickedTiles(newClickedTiles);

    if (mineList.includes(tile_id)) {
      // BITCH ASS LOSER DUMB ASS UGLY ASS LOSER FUCK YOU RAHHH
      let updatedStatus = [...tileStatus];
      updatedStatus[tile_num] = "lose";
      endGame(updatedStatus);

      dispatch({ type: "setBet", new: 0 });
    } else {
      // YOU WON WOOOOOOO
      let updatedStatus = [...tileStatus];
      updatedStatus[tile_num] = "win";
      setTileStatus(updatedStatus);

      let newBet = vars.bet;
      let mult = minesToMulti[vars.mineCount] * multiplierOffset;
      if (vars.allIn) mult = mult ** allInBonus;
      newBet *= mult;
      newBet = roundTo(newBet, 2);
      dispatch({ type: "setBet", new: newBet });

      statsDispatch({ type: "setMinesWins", new: stats.minesWins + 1 });
    }

    // handle curTile
    let newCurTile = 0;
    while (newClickedTiles.includes(`tile-${newCurTile}`)) {
      newCurTile += 1;
    }
    setCurTile(newCurTile);
  }

  function endGame(updatedStatus) {
    setGameOver(true);
    let newStatus = updatedStatus;
    for (let tile_num of mineNumbers) {
      if (updatedStatus[tile_num] == "") {
        if (mineList.includes(`tile-${tile_num}`)) {
          newStatus[tile_num] = "danger";
        } else {
          newStatus[tile_num] = "safe";
        }
      }
    }
    setTileStatus(newStatus);
  }

  function resetGame() {
    setTileStatus(Array(25).fill(""));
    setGameOver(false);
    setCurTile(0);
  }

  // on MOUNT and GAME MODE change
  useEffect(() => {
    if (vars.gameMode == false) {
      setClickedTiles([]);
    }
  }, [vars.gameMode]);

  // handle key presses
  const gameModeRef = useRef(vars.gameMode);
  useEffect(() => {
    function onKeyUp(e) {
      if (!gameModeRef.current) {
        switch (e.key) {
          case "j":
            return hardKeyRef.current.click();
          case "i":
            return doubleKeyRef.current.click();
          case "o":
            return halfKeyRef.current.click();
          case "p":
            return maxKeyRef.current.click();
        }
      } else {
        switch (e.key) {
          case "j":
            return hardKeyRef.current.click();
          case "k":
            return softKeyRef.current.click();
        }
      }
    }
    document.addEventListener("keyup", onKeyUp);

    // clean up
    return () => {
      document.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  // update gameModeRef for keybinds
  useEffect(() => {
    gameModeRef.current = vars.gameMode;
  }, [vars.gameMode]);

  return (
    <>
      <minesVarsContext.Provider value={vars}>
        <minesVarsDispatchContext.Provider value={dispatch}>
          <div id="mines-grid-div">
            {Array.from(Array(5).keys()).map((row) => (
              <div key={row}>
                {Array.from(Array(5).keys()).map((tile) => (
                  <button
                    key={tile}
                    className={`tile ${tileStatus[tile + row * 5]}`}
                    id={`tile-${tile + row * 5}`}
                    disabled={
                      !vars.gameMode ||
                      gameOver ||
                      clickedTiles.includes(`tile-${tile + row * 5}`)
                    }
                    onClick={() => {
                      onTileCLicked(tile + row * 5);
                    }}
                    ref={
                      vars.gameMode
                        ? curTile == tile + row * 5
                          ? hardKeyRef
                          : null
                        : null
                    }
                  ></button>
                ))}
                <br />
              </div>
            ))}
          </div>
          {vars.gameMode ? (
            <MinesGameDiv resetGame={resetGame} softKey={softKeyRef} />
          ) : (
            <MinesBetDiv
              placeMines={placeMines}
              hardKey={hardKeyRef}
              doubleKey={doubleKeyRef}
              halfKey={halfKeyRef}
              maxKey={maxKeyRef}
            />
          )}
        </minesVarsDispatchContext.Provider>
      </minesVarsContext.Provider>
    </>
  );
};

export default Mines;
