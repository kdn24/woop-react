import {
  createContext,
  useReducer,
  useState,
  useContext,
  useEffect,
  useRef,
} from "react";
import { roundTo, StatsContext, StatsDispatchContext } from "../../../App";
import HiloBetDiv from "./HiloBetDiv";
import HiloGameDiv from "./HiloGameDiv";
import Card from "../Blackjack/Card";
import "./Hilo.css";

const numToSuit = {
  0: "c",
  1: "d",
  2: "h",
  3: "s",
};
const numToFace = {
  1: "A",
  10: "T",
  11: "J",
  12: "Q",
  13: "K",
};
const faceToValue = {
  A: 1,
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  T: 10,
  J: 11,
  Q: 12,
  K: 13,
};

function ShuffledDeck() {
  // create deck of cards
  let defaultDeck = [];

  for (let i = 1; i < 14; i++) {
    for (let suit = 0; suit < 4; suit++) {
      let card_value = i.toString();
      if (i == 1 || i > 9) {
        card_value = numToFace[i];
      }
      defaultDeck.push([card_value, numToSuit[suit]]);
    }
  }

  // Shuffle deck
  let initDeck = defaultDeck;
  let newDeck = [];

  for (let i = 0; i < 52; i++) {
    let rand = Math.floor(Math.random() * initDeck.length);
    newDeck.push(initDeck[rand]);
    initDeck.splice(initDeck.indexOf(initDeck[rand]), 1); // remove from default deck
  }
  return newDeck;
}

// REDUCER
const initialHiloVars = {
  gameMode: false,
  bet: 10,
  cards: [["", ""]],
  allIn: false,
};

export const hiloVarsContext = createContext();
export const hiloVarsDispatchContext = createContext();

function hiloGameReducer(vars, action) {
  switch (action.type) {
    case "setBet":
      return { ...vars, bet: action.new };
    case "setGameMode":
      return { ...vars, gameMode: action.new };
    case "setCards":
      return { ...vars, cards: action.new };
    case "setAllIn":
      return { ...vars, allIn: action.new };
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

const Hilo = () => {
  const [vars, dispatch] = useReducer(hiloGameReducer, initialHiloVars);
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [deck, setDeck] = useState(ShuffledDeck());
  const [status, setStatus] = useState("neutral");
  const [flippedCards, setFlippedCards] = useState(1);
  const multiplier = stats.easyMode ? 1.45 : 1.3;
  const allInBonus = 1.4;

  const hardKeyRef = useRef();
  const softKeyRef = useRef();
  const lowKeyRef = useRef();
  const doubleKeyRef = useRef();
  const halfKeyRef = useRef();
  const maxKeyRef = useRef();

  function startGame() {
    dealFirstCard();
  }

  function resetGame() {
    setStatus("neutral");
    setDeck(ShuffledDeck);
    dispatch({ type: "setCards", new: [["", ""]] });
  }

  // deal card; check if lost
  function onHigherClicked() {
    let newCards = dealNewCard();

    let curValue = faceToValue[newCards[newCards.length - 1][0]];
    let prevValue = faceToValue[newCards[newCards.length - 2][0]];
    if (curValue < prevValue) {
      loseGame();
      return;
    }

    let newBet = vars.bet;
    newBet *= multiplier;
    if (vars.allIn) newBet *= allInBonus;
    newBet = roundTo(newBet, 2);
    dispatch({ type: "setBet", new: newBet });

    let newFlippedCards = flippedCards;
    newFlippedCards += 1;
    setFlippedCards(newFlippedCards);
    if (newFlippedCards > stats.hiloCardBest)
      statsDispatch({ type: "setHiloCardBest", new: newFlippedCards });
  }

  // deal card; check if lost
  function onLowerClicked() {
    let newCards = dealNewCard();

    let curValue = faceToValue[newCards[newCards.length - 1][0]];
    let prevValue = faceToValue[newCards[newCards.length - 2][0]];
    if (curValue > prevValue) {
      loseGame();
      return;
    }

    let newBet = vars.bet;
    newBet *= multiplier;
    if (vars.allIn) newBet *= allInBonus;
    newBet = roundTo(newBet, 2);
    dispatch({ type: "setBet", new: newBet });

    let newFlippedCards = flippedCards;
    newFlippedCards += 1;
    setFlippedCards(newFlippedCards);
    if (newFlippedCards > stats.hiloCardBest)
      statsDispatch({ type: "setHiloCardBest", new: newFlippedCards });
  }

  // replace the empty card with an actual card
  function dealFirstCard() {
    let newCards = [deck[0]];
    deck.shift();
    dispatch({ type: "setCards", new: newCards });
  }

  // add another card
  function dealNewCard() {
    let newCards = vars.cards;
    newCards.push(deck[0]);
    deck.shift();
    dispatch({ type: "setCards", new: newCards });
    return newCards;
  }

  // make card color red; set bet to 0
  function loseGame() {
    setStatus("lose");
    dispatch({ type: "setBet", new: 0 });
    setFlippedCards(1);
  }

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
          case "l":
            return lowKeyRef.current.click();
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
    <hiloVarsContext.Provider value={vars}>
      <hiloVarsDispatchContext.Provider value={dispatch}>
        <div id="hilo-board-div">
          <div id="flipped-cards-div">
            {vars.cards.map((card, idx) => (
              <Card
                key={`${idx + 1}`}
                idx={idx + 1}
                cardValues={card}
                holder="dealer"
                status={status}
                flipped={card ? (card[0] == "" ? "flipped" : "") : ""}
              />
            ))}
          </div>
          <div id="hilo-buttons-div">
            <button
              id="high-button"
              onClick={onHigherClicked}
              disabled={(status == "lose" ? true : false) || !vars.gameMode}
              ref={vars.gameMode ? hardKeyRef : null}
            >
              <img src="/gameItemTextures/HighIcon.png" alt="Higher" />
              <h3>Higher</h3>
            </button>
            <button
              id="low-button"
              onClick={onLowerClicked}
              disabled={(status == "lose" ? true : false) || !vars.gameMode}
              ref={lowKeyRef}
            >
              <h3>Lower</h3>
              <img src="/gameItemTextures/LowIcon.png" alt="Lower" />
            </button>
          </div>
        </div>
        {vars.gameMode ? (
          <HiloGameDiv resetGame={resetGame} softKey={softKeyRef} />
        ) : (
          <HiloBetDiv
            startGame={startGame}
            hardKey={hardKeyRef}
            doubleKey={doubleKeyRef}
            halfKey={halfKeyRef}
            maxKey={maxKeyRef}
          />
        )}
      </hiloVarsDispatchContext.Provider>
    </hiloVarsContext.Provider>
  );
};

export default Hilo;
