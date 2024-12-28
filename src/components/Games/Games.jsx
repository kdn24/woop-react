import { useContext } from "react";
import "./Games.css";
import { StatsContext, StatsDispatchContext } from "../../App";

const Games = () => {
  const [stats, dispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  // All mingigame click handlers
  function onClickerMgClick() {
    dispatch({ type: "setCurGame", new: "clicker" });
  }

  function onClimbMgClick() {
    dispatch({ type: "setCurGame", new: "climb" });
  }

  function onMinesMgClick() {
    dispatch({ type: "setCurGame", new: "mines" });
  }

  function onBlackjackMgClick() {
    dispatch({ type: "setCurGame", new: "blackjack" });
  }

  function onBombMgClick() {
    dispatch({ type: "setCurGame", new: "bomb" });
  }

  function onPlinkoMgClick() {
    dispatch({ type: "setCurGame", new: "plinko" });
  }

  function onHiloMgClick() {
    dispatch({ type: "setCurGame", new: "hilo" });
  }

  return (
    <div id="minigame-div">
      <button id="clicker-mg-button" onClick={onClickerMgClick}>
        CLICKER
      </button>
      <button id="climb-mg-button" onClick={onClimbMgClick}>
        CLIMB
      </button>
      <button id="mines-mg-button" onClick={onMinesMgClick}>
        MINES
      </button>
      <button id="blackjack-mg-button" onClick={onBlackjackMgClick}>
        BLACKJACK
      </button>
      <button id="plinko-mg-button" onClick={onPlinkoMgClick}>
        PLINKO
      </button>
      <button id="hilo-mg-button" onClick={onHiloMgClick}>
        HILO
      </button>
      <button id="secret"></button>
    </div>
  );
};

export default Games;
