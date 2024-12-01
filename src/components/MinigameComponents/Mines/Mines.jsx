import { createContext, useReducer, useEffect, useState } from "react";
import MinesBetDiv from "./MinesBetDiv";
import MinesGameDiv from "./MinesGameDiv";
import "./Mines.css";
import { roundTo } from "../../../App";

const baseMineMulti = 1.095;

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
  }
}

const Mines = ({
  minesToMulti = {
    1: 1.13,
    2: 1.27,
    3: 1.43,
    4: 1.61,
    5: 1.81,
    6: 2.03,
    7: 2.29,
    8: 2.58,
    9: 2.9,
    10: 3.7,
    11: 3.68,
    12: 4.14,
    13: 4.66,
    14: 5.24,
    15: 5.9,
    16: 6.65,
    17: 7.48,
    18: 8.42,
    19: 9.48,
    20: 10.67,
    21: 12.01,
    22: 13.52,
    23: 15,
    24: 20,
  },
}) => {
  const [vars, dispatch] = useReducer(minesReducer, initialMinesVars);
  const [mineList, setMineList] = useState();
  const [clickedTiles, setClickedTiles] = useState([]);
  const [tileStatus, setTileStatus] = useState(Array(25).fill(""));
  const [gameOver, setGameOver] = useState(false);

  // create array of increasing numbers for the number of mines
  let mineNumbers = Array.from(Array(25).keys());

  function placeMines() {
    let mine_tiles = [];
    for (let i = 0; i < vars.mineCount; i++) {
      let rand_tile_num = Math.ceil(Math.random() * 25);
      // keep cycling if already chosen
      while (mine_tiles.includes(`tile-${rand_tile_num}`)) {
        rand_tile_num = Math.ceil(Math.random() * 25);
      }
      mine_tiles.push(`tile-${rand_tile_num}`);
    }
    setMineList(mine_tiles);
  }

  function onTileCLicked(tile_num) {
    let tile_id = `tile-${tile_num}`;

    // add this tile to clickedTiles
    setClickedTiles([...clickedTiles, tile_id]);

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
      newBet *= minesToMulti[vars.mineCount];
      newBet = roundTo(newBet, 2);
      dispatch({ type: "setBet", new: newBet });
    }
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
  }

  // on MOUNT and GAME MODE change
  useEffect(() => {
    if (vars.gameMode == false) {
      setClickedTiles([]);
    }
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
                    id={`tile-${tile + (row - 1) * 5}`}
                    disabled={
                      !vars.gameMode ||
                      gameOver ||
                      clickedTiles.includes(`tile-${tile + row * 5}`)
                    }
                    onClick={() => {
                      onTileCLicked(tile + row * 5);
                    }}
                  ></button>
                ))}
                <br />
              </div>
            ))}
          </div>
          {vars.gameMode ? (
            <MinesGameDiv resetGame={resetGame} />
          ) : (
            <MinesBetDiv placeMines={placeMines} />
          )}
        </minesVarsDispatchContext.Provider>
      </minesVarsContext.Provider>
    </>
  );
};

// declare reducer variables
const initialMinesVars = {
  mineCount: 5,
  bet: 10,
  gameMode: false,
};

export default Mines;
