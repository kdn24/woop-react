import { useContext, useState } from "react";
import Clicker from "../MinigameComponents/Clicker/Clicker";
import Climb from "../MinigameComponents/Climb/Climb";
import Mines from "../MinigameComponents/Mines/Mines";
import Blackjack from "../MinigameComponents/Blackjack/Blackjack";
import Plinko from "../MinigameComponents/Plinko/Plinko";
import Hilo from "../MinigameComponents/Hilo/Hilo";
import { StatsContext, StatsDispatchContext } from "../../App";

const Main = () => {
  const [stats, dispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const name_to_html = {
    clicker: <Clicker />,
    climb: <Climb />,
    mines: <Mines />,
    blackjack: <Blackjack />,
    plinko: <Plinko />,
    hilo: <Hilo />,
  };

  return <div id="main-div">{name_to_html[stats.curGame]}</div>;
};

export default Main;
