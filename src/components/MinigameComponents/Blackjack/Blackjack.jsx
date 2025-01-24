import {
  useState,
  createContext,
  useReducer,
  useEffect,
  useContext,
  useRef,
} from "react";
import { StatsContext, StatsDispatchContext } from "../../../App";
import "./Blackjack.css";
import BlackjackBetDiv from "./BlackjackBetDiv";
import BlackjackGameDiv from "./BlackjackGameDiv";
import Card from "./Card";

const initialBlackjackVars = {
  bet: 10,
  gameMode: false,
  deck: [],
  dealerHand: [
    ["", ""],
    ["", ""],
  ],
  playerHand: [
    ["", ""],
    ["", ""],
  ],
  dealerTotal: 0,
  playerTotal: 0,
  allIn: false,
};

export const blackjackVarsContext = createContext();
export const blackjackVarsDispatchContext = createContext();

function blackjackGameReducer(vars, action) {
  switch (action.type) {
    case "setBet":
      return { ...vars, bet: action.new };
    case "winBet":
      return { ...vars, bet: vars.bet * winMultiplier };
    case "superWinBet":
      return { ...vars, bet: vars.bet * superWinMultiplier };
    case "setGameMode":
      return { ...vars, gameMode: action.new };
    case "setDeck":
      return { ...vars, deck: action.new };
    case "setPlayerHand":
      return { ...vars, playerHand: action.new };
    case "setDealerHand":
      return { ...vars, dealerHand: action.new };
    case "setPlayerTotal":
      return { ...vars, playerTotal: action.new };
    case "setDealerTotal":
      return { ...vars, dealerTotal: action.new };
    case "setAllIn":
      return { ...vars, allIn: action.new };
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

const faceToValue = {
  A: 11,
  1: 1,
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  T: 10,
  J: 10,
  Q: 10,
  K: 10,
};

export function sumOfCards(hand) {
  let handValues = [];
  for (let card of hand) {
    let value = faceToValue[card[0]];
    handValues.push(value);
  }
  let sum = handValues.reduce((x, y) => x + y, 0);
  return sum;
}

export function reducedAces(givenTotal, givenAceCount) {
  let total = givenTotal;
  let aceCount = givenAceCount;
  // check for bust
  while (total > 21 && aceCount > 0) {
    total -= 10;
    aceCount -= 1;
  }
  return total;
}

const Blackjack = () => {
  const [vars, dispatch] = useReducer(
    blackjackGameReducer,
    initialBlackjackVars
  );
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [playerCards, setPlayerCards] = useState([
    ["", ""],
    ["", ""],
  ]);
  const [dealerCards, setDealerCards] = useState();
  const [playerStatus, setPlayerStatus] = useState("neutral");
  const [dealerStatus, setDealerStatus] = useState("neutral");
  const [playerAceCount, setPlayerAceCount] = useState(0);
  const [dealerAceCount, setDealerAceCount] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const [winMultiplier, setWinMultiplier] = useState(
    stats.easyMode ? 2.5 : 2.2
  );
  const [superWinMultiplier, setSuperWinMultiplier] = useState(
    stats.easyMode ? 3 : 2.8
  );
  const allInBonus = 9;

  const hardKeyRef = useRef();
  const softKeyRef = useRef();
  const doubleKeyRef = useRef();
  const halfKeyRef = useRef();
  const maxKeyRef = useRef();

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
  const suitToColor = {
    d: "#ff3131",
    h: "#ff3131",
    c: "#000000",
    s: "#000000",
  };

  function startGame() {
    dealCards();
  }

  function dealCards() {
    // create deck of cards
    let default_deck = [];

    for (let i = 1; i < 14; i++) {
      for (let suit = 0; suit < 4; suit++) {
        let card_value = i.toString();
        if (i == 1 || i > 9) {
          card_value = numToFace[i];
        }
        default_deck.push(card_value + "-" + numToSuit[suit]);
      }
    }

    // Shuffle deck
    let init_deck = default_deck;
    let deck = [];

    for (let i = 0; i < 52; i++) {
      let rand = Math.floor(Math.random() * init_deck.length);
      deck.push(init_deck[rand]);
      init_deck.splice(init_deck.indexOf(init_deck[rand]), 1); // remove from default deck
    }

    // Deal card values to player and dealer
    let newDealerCards = [];
    let newPlayerCards = [];
    newDealerCards.push(deck[0].split("-"));
    deck.shift();
    newDealerCards.push(deck[0].split("-"));
    deck.shift();
    newPlayerCards.push(deck[0].split("-"));
    deck.shift();
    newPlayerCards.push(deck[0].split("-"));
    deck.shift();

    // Count aces in initial hands
    let newPlayerAceCount = 0;
    for (let card of newPlayerCards) {
      if (card[0] == "A") {
        newPlayerAceCount += 1;
      }
    }
    let newDealerAceCount = 0;
    for (let card of newDealerCards) {
      if (card[0] == "A") {
        newDealerAceCount += 1;
      }
    }

    let playerTotal = reducedAces(
      sumOfCards(newPlayerCards),
      newPlayerAceCount
    );
    let dealerTotal = reducedAces(
      sumOfCards(newDealerCards),
      newDealerAceCount
    );

    setPlayerAceCount(newPlayerAceCount);
    setDealerAceCount(newDealerAceCount);

    dispatch({ type: "setDeck", new: deck });
    dispatch({
      type: "setPlayerHand",
      new: newPlayerCards,
    });
    dispatch({ type: "setDealerHand", new: newDealerCards });
    dispatch({ type: "setPlayerTotal", new: playerTotal });
    dispatch({ type: "setDealerTotal", new: dealerTotal });
  }

  function loseGame() {
    setPlayerStatus("lose");
    setDealerStatus("win");

    // switch to keep button

    // lose money
    dispatch({ type: "setBet", new: 0 });

    setGameOver(true);
  }

  function winGame() {
    setPlayerStatus("win");
    setDealerStatus("lose");

    let newBet = vars.bet * winMultiplier;
    if (vars.allIn) newBet *= allInBonus;
    dispatch({ type: "setBet", new: newBet });

    setGameOver(true);

    statsDispatch({ type: "setBlackjackWins", new: stats.blackjackWins + 1 });
  }

  function superWinGame() {
    setPlayerStatus("super-win");
    setDealerStatus("lose");

    let newBet = vars.bet * superWinMultiplier;
    if (vars.allIn) newBet *= allInBonus;
    dispatch({ type: "setBet", new: newBet });

    setGameOver(true);
    console.log("yurt bljc");

    statsDispatch({ type: "setBlackjackWins", new: stats.blackjackWins + 1 });
  }

  function tieGame() {
    setPlayerStatus("safe");
    setDealerStatus("safe");

    setGameOver(true);
  }

  function resetGame() {
    setPlayerCards([]);
    setDealerCards([]);
    setPlayerStatus("neutral");
    setDealerStatus("neutral");
    setPlayerAceCount(0);
    setGameOver(false);
    dispatch({ type: "setDeck", new: [] });
    dispatch({
      type: "setDealerHand",
      new: [
        ["", ""],
        ["", ""],
      ],
    });
    dispatch({
      type: "setPlayerHand",
      new: [
        ["", ""],
        ["", ""],
      ],
    });
    dispatch({ type: "setGameMode", new: false });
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
      <blackjackVarsContext.Provider value={vars}>
        <blackjackVarsDispatchContext.Provider value={dispatch}>
          <div id="blackjack-board">
            <h2 id="dealer-total-display">
              {vars.gameMode
                ? gameOver
                  ? vars.dealerTotal
                  : "?"
                : "Dealer's Hand"}
            </h2>
            <div id="dealer-hand-div">
              {vars.dealerHand.map((card, idx) => (
                <Card
                  key={`d-${idx}`}
                  idx={idx}
                  cardValues={card}
                  holder="dealer"
                  status={dealerStatus}
                  flipped={
                    idx == 1
                      ? gameOver
                        ? ""
                        : "flipped"
                      : !vars.gameMode
                      ? "flipped"
                      : ""
                  }
                />
              ))}
            </div>
            <hr id="hand-divider" />
            <h2 id="player-total-display">
              {vars.gameMode ? vars.playerTotal : "Your Hand"}
            </h2>
            <div id="player-hand-div">
              {vars.playerHand.map((card, idx) => (
                <Card
                  key={`p-${idx}`}
                  idx={idx}
                  cardValues={card}
                  holder="player"
                  status={playerStatus}
                  flipped={!vars.gameMode ? "flipped" : ""}
                />
              ))}
            </div>
          </div>
          {vars.gameMode ? (
            <BlackjackGameDiv
              loseGame={loseGame}
              winGame={winGame}
              superWinGame={superWinGame}
              tieGame={tieGame}
              initialPlayerAceCount={playerAceCount}
              initialDealerAceCount={dealerAceCount}
              resetGame={resetGame}
              hardKey={hardKeyRef}
              softKey={softKeyRef}
            />
          ) : (
            <BlackjackBetDiv
              startGame={startGame}
              hardKey={hardKeyRef}
              doubleKey={doubleKeyRef}
              halfKey={halfKeyRef}
              maxKey={maxKeyRef}
            />
          )}
        </blackjackVarsDispatchContext.Provider>
      </blackjackVarsContext.Provider>
    </>
  );
};

export default Blackjack;
