import { useContext } from "react";
import "./Games.css";
import { Context } from "../../App";

const Games = () => {
  const { curGame, setCurGame } = useContext(Context);

  // All mingigame click handlers
  function onClickerMgClick() {
    setCurGame("clicker");
  }

  function onClimbMgClick() {
    setCurGame("climb");
  }

  function onMinesMgClick() {
    setCurGame("mines");
  }

  function onBlackjackMgClick() {
    setCurGame("blackjack");
  }

  function onBombMgClick() {
    setCurGame("bomb");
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
      <button id="bomb-mg-button" onClick={onBombMgClick}>
        BOMB
      </button>
      <button id="secret"></button>
    </div>
  );
};

export default Games;
