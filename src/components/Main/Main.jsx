import { useContext, useState } from "react";
import Clicker from "../MinigameComponents/Clicker/Clicker";
import Climb from "../MinigameComponents/Climb/Climb";
import Mines from "../MinigameComponents/Mines/Mines";
import Blackjack from "../MinigameComponents/Blackjack/Blackjack";
import Bomb from "../MinigameComponents/Bomb/Bomb";
import { Context } from "../../App";

const Main = () => {
  const name_to_html = {
    clicker: <Clicker />,
    climb: <Climb />,
    mines: <Mines />,
    blackjack: <Blackjack />,
    bomb: <Bomb />,
  };
  const { curGame, setCurGame } = useContext(Context);

  return <div id="main-div">{name_to_html[curGame]}</div>;
};

export default Main;
