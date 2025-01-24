import { useContext, useEffect, useState } from "react";
import {
  blackjackVarsContext,
  blackjackVarsDispatchContext,
  sumOfCards,
  reducedAces,
} from "./Blackjack";
import { roundTo, StatsContext, StatsDispatchContext } from "../../../App";

const BlackjackGameDiv = ({
  loseGame,
  winGame,
  superWinGame,
  tieGame,
  initialPlayerAceCount,
  initialDealerAceCount,
  resetGame,
  hardKey,
  softKey,
}) => {
  const [vars, dispatch] = [
    useContext(blackjackVarsContext),
    useContext(blackjackVarsDispatchContext),
  ];
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [gameOver, setGameOver] = useState(false);
  const [playerAceCount, setPlayerAceCount] = useState(initialPlayerAceCount);
  const [dealerAceCount, setDealerAceCount] = useState(initialDealerAceCount);
  const [dealerTotal, setDealerTotal] = useState(sumOfCards(vars.dealerHand));

  function onHitClicked() {
    let newDeck = vars.deck;
    let newPlayerHand = vars.playerHand;

    let newCard = newDeck.shift();
    newCard = newCard.split("-");
    newPlayerHand.push(newCard);

    let newAceCount = playerAceCount;
    let total = sumOfCards(newPlayerHand);

    // check if new card is ace
    if (newCard[0] == "A") {
      newAceCount += 1;
    }

    total = reducedAces(total, newAceCount);

    if (total > 21) {
      determineWinner();
    }

    setPlayerAceCount(newAceCount);
    dispatch({ type: "setDeck", new: newDeck });
    dispatch({ type: "setPlayerHand", new: newPlayerHand });
    dispatch({ type: "setPlayerTotal", new: total });
  }

  function onStandClicked() {
    let playerTotal = reducedAces(sumOfCards(vars.playerHand), playerAceCount);
    if (playerTotal == 21) {
      superWinGame();
      setGameOver(true);
      return;
    }
    dealerPlay();
  }

  function dealerPlay() {
    let total = dealerTotal;
    let newAceCount = dealerAceCount;
    let newDeck = vars.deck;
    let newDealerHand = vars.dealerHand;

    while (total < 17) {
      let newCard = newDeck.shift();
      newCard = newCard.split("-");
      newDealerHand.push(newCard);

      total = sumOfCards(newDealerHand);

      // check if new card is ace
      if (newCard[0] == "A") {
        newAceCount += 1;
      }

      total = reducedAces(total, newAceCount);

      setDealerTotal(total);
      dispatch({ type: "setDeck", new: newDeck });
      dispatch({ type: "setDealerHand", new: newDealerHand });
      dispatch({ type: "setDealerTotal", new: total });

      if (total > 21) {
        winGame();
        setGameOver(true);
        return;
      }
    }
    determineWinner();
  }

  function determineWinner() {
    let playerTotal = reducedAces(sumOfCards(vars.playerHand), playerAceCount);
    let DealerTotal = reducedAces(sumOfCards(vars.dealerHand), dealerAceCount); // separate from the dealerTotal state

    if (playerTotal > 21) {
      loseGame();
    } else if (playerTotal == DealerTotal) {
      tieGame();
    } else if (playerTotal > DealerTotal) {
      winGame();
    } else {
      loseGame();
    }
    setGameOver(true);
  }

  function onKeepClicked() {
    const score = stats.score;
    let newScore = score + vars.bet;
    statsDispatch({ type: "setScore", new: newScore });

    resetGame();
  }

  return (
    <div id="game-div">
      <h1
        id="bet-display"
        style={{
          color: vars.allIn ? "var(--super-win-bg)" : "var(--main-text)",
        }}
      >
        {vars.bet.toFixed(2)}
      </h1>
      <div id="game-div-buttons">
        <button
          id="hit-button"
          onClick={onHitClicked}
          hidden={gameOver}
          disabled={gameOver}
          ref={hardKey}
        >
          HIT
        </button>
        <button
          id="stand-button"
          onClick={onStandClicked}
          hidden={gameOver}
          disabled={gameOver}
          ref={!gameOver ? softKey : null}
        >
          STAND
        </button>
        <button
          id="keep-button"
          onClick={onKeepClicked}
          hidden={!gameOver}
          ref={gameOver ? softKey : null}
        >
          KEEP
        </button>
      </div>
    </div>
  );
};

export default BlackjackGameDiv;
