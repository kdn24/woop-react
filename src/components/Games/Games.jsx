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
        <img
          src="/gameIcons/ClickerIcon.png"
          alt="Clicker"
          width={"100"}
          height={"100"}
        />
      </button>
      <button id="climb-mg-button" onClick={onClimbMgClick}>
        <img
          src="/gameIcons/ClimbIcon.png"
          alt="Climb"
          width={"100"}
          height={"100"}
        />
      </button>
      <button
        id="mines-mg-button"
        onClick={onMinesMgClick}
        disabled={!stats.unlockedGames.includes("mines")}
        style={{ opacity: stats.unlockedGames.includes("mines") ? 1 : 0.5 }}
      >
        <img
          src="/gameIcons/MinesIcon.png"
          alt="Mines"
          width={"100"}
          height={"100"}
        />
      </button>
      <button
        id="blackjack-mg-button"
        onClick={onBlackjackMgClick}
        disabled={!stats.unlockedGames.includes("blackjack")}
      >
        <img
          src="/gameIcons/BlackjackIcon.png"
          alt="Blackjack"
          width={"100"}
          height={"100"}
          style={{
            opacity: stats.unlockedGames.includes("blackjack") ? 1 : 0.5,
          }}
        />
      </button>
      <button
        id="plinko-mg-button"
        onClick={onPlinkoMgClick}
        disabled={!stats.unlockedGames.includes("plinko")}
      >
        <img
          src="/gameIcons/PlinkoIcon.png"
          alt="Plinko"
          width={"100"}
          height={"100"}
          style={{ opacity: stats.unlockedGames.includes("plinko") ? 1 : 0.5 }}
        />
      </button>
      <button
        id="hilo-mg-button"
        onClick={onHiloMgClick}
        disabled={!stats.unlockedGames.includes("hilo")}
      >
        <img
          src="/gameIcons/HiloIcon.png"
          alt="Hilo"
          width={"100"}
          height={"100"}
          style={{ opacity: stats.unlockedGames.includes("hilo") ? 1 : 0.5 }}
        />
      </button>
    </div>
  );
};

export default Games;
