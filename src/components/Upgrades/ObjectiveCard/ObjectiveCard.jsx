import { useContext, useEffect, useState } from "react";
import "./ObjectiveCard.css";
import { StatsContext, StatsDispatchContext } from "../../../App";
import { objectivesList } from "./ObjectiveList";

const objectiveLoop = [
  {
    total: 3000,
    description: "Own $_ worth of stack items",
    stat: "stackWorth",
    add: 9000,
  },
  {
    total: 2,
    description: "Hit 10x on climb _ times",
    stat: "climbSuperWins",
    add: 0.5,
  },
  {
    total: 150,
    description: "Make your stack _ft tall",
    stat: "stackHeight",
    add: 150,
  },
  {
    total: 7,
    description: "Flip at least _ cards in a row in Hilo",
    stat: "hiloCardBest",
    add: 0.5,
  },
  {
    total: 6000,
    description: "Own $_ worth of stack items",
    stat: "stackWorth",
    add: 9000,
  },
  {
    total: 2,
    description: "Hit a golden slot on plinko _ times",
    stat: "plinkoSuperWins",
    add: 0.5,
  },
  {
    total: 200,
    description: "Make your stack _ft tall",
    stat: "stackHeight",
    add: 150,
  },
  {
    total: 25,
    description: "Hit _ green tiles in mines",
    stat: "minesWins",
    add: 5,
  },
  {
    total: 10000,
    description: "Own $_ worth of stack items",
    stat: "stackWorth",
    add: 9000,
  },
  {
    total: 5,
    description: "Win blackjack _ times",
    stat: "blackjackWins",
    add: 1,
  },
  {
    total: 250,
    description: "Make your stack _ft tall",
    stat: "stackHeight",
    add: 150,
  },
];

const ObjectiveCard = ({ type }) => {
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [completed, setCompleted] = useState(false);
  const [curStat, setCurStat] = useState("score");
  const stringToStat = {
    stackHeight: stats.stackHeight,
    stackWorth: stats.stackWorth,
    score: stats.score,
    unlockedGames: stats.unlockedGames.length,
    climbSuperWins: stats.climbSuperWins,
    minesWins: stats.minesWins,
    blackjackWins: stats.blackjackWins,
    plinkoSuperWins: stats.plinkoSuperWins,
    hiloCardBest: stats.hiloCardBest,
    clickerPower: stats.clickerPower,
  };
  const stringToType = {
    climbSuperWins: "setClimbSuperWins",
    minesWins: "setMinesWins",
    blackjackWins: "setBlackjackWins",
    plinkoSuperWins: "setPlinkoSuperWins",
    hiloCardBest: "setHiloCardBest",
  };

  // increment curObjective; increment level
  function onLevelUpClicked() {
    let newCurObj = stats.curObjective + 1;
    statsDispatch({ type: "setCurObjective", new: newCurObj });
    statsDispatch({ type: "setLevel", new: newCurObj + 1 });

    let resetStats = [
      "climbSuperWins",
      "minesWins",
      "blackjackWins",
      "plinkoSuperWins",
      "hiloCardBest",
    ];
    if (resetStats.includes(getCurObjective(newCurObj).stat)) {
      statsDispatch({
        type: stringToType[getCurObjective(newCurObj).stat],
        new: 0,
      });
    }
  }

  function getCurObjective(idx) {
    let obj;

    if (idx < objectivesList.length) {
      obj = objectivesList[idx];
    } else {
      let pointer = idx - objectivesList.length;
      let loopNum = Math.floor(pointer / (objectiveLoop.length - 1));
      pointer = pointer % (objectiveLoop.length - 1);

      let newObj = objectiveLoop[pointer];
      let newTotal = newObj.total + newObj.add * loopNum;
      newTotal = Math.floor(newTotal);
      let newDescription = newObj.description.replaceAll("_", newTotal);

      obj = { ...newObj, total: newTotal, description: newDescription };
    }

    return obj;
  }

  // update completion of objective
  useEffect(() => {
    let obj = getCurObjective(stats.curObjective);
    let curStat = stringToStat[obj.stat];
    if (obj.total != 0) {
      if (curStat >= obj.total) {
        setCompleted(true);
      } else {
        setCompleted(false);
      }
    } else {
      if (curStat == obj.total) {
        setCompleted(true);
      } else {
        setCompleted(false);
      }
    }
  }, [stats[getCurObjective(stats.curObjective).stat], stats.curObjective]);

  // update curStat
  useEffect(() => {
    setCurStat(getCurObjective(stats.curObjective).stat);
  }, [stats.curObjective]);

  return (
    <div
      id="objective-card-div"
      style={{
        boxShadow: completed
          ? "0 0 20px 0 var(--disabled-button-bg)"
          : "0 0 10px 0 var(--disabled-button-bg)",
      }}
    >
      <div id="objective-card-labels-div">
        <h1 id="objective-card-label">Objective</h1>
        <p id="objective-card-description">
          {getCurObjective(stats.curObjective).description}
        </p>
      </div>

      <hr id="objective-divider" />
      <div id="objective-card-lower-div">
        <div id="objective-progress-div">
          <h2 id="objective-progress">
            {stringToStat[curStat].toLocaleString("en-GB", {
              notation: "compact",
              compactDisplay: "short",
              minimumSignificantFigures: 3,
              roundingMode: "floor",
            })}
          </h2>
          <h2 id="objective-progress-slash">/</h2>
          <h2 id="objective-total">
            {getCurObjective(stats.curObjective).total.toLocaleString("en-GB", {
              notation: "compact",
              compactDisplay: "short",
              minimumSignificantFigures: 3,
              roundingMode: "floor",
            })}
          </h2>
        </div>
        <button
          id="objective-levelup-button"
          disabled={!completed}
          onClick={onLevelUpClicked}
        >
          Level Up
        </button>
      </div>
    </div>
  );
};

export default ObjectiveCard;
