import {
  createContext,
  useReducer,
  useState,
  useContext,
  useEffect,
  useRef,
} from "react";
import { StatsContext, StatsDispatchContext, roundTo } from "../../../App";
import "./Climb.css";
import ClimbBetDiv from "./ClimbBetDiv";
import ClimbGameDiv from "./ClimbGameDiv";

const initialClimbVars = {
  gameMode: false,
  bet: 10,
  stepNum: 1,
  allIn: false,
};

export const climbVarsContext = createContext();
export const climbVarsDispatchContext = createContext();

function climbGameReducer(vars, action) {
  switch (action.type) {
    case "setBet":
      return { ...vars, bet: action.new };
    case "incBet":
      return { ...vars, bet: vars.bet + 3 };
    case "incStepNum":
      return { ...vars, stepNum: vars.stepNum + 1 };
    case "resetStepNum":
      return { ...vars, stepNum: 1 };
    case "boomStepNum":
      return { ...vars, stepNum: 6 };
    case "setGameMode":
      return { ...vars, gameMode: action.new };
    case "setAllIn":
      return { ...vars, allIn: action.new };
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

const Climb = ({ steps = 5 }) => {
  const [vars, dispatch] = useReducer(climbGameReducer, initialClimbVars);
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [stepStatus, setStepStatus] = useState(Array(steps).fill(""));
  const stepToChance = stats.easyMode
    ? [93, 82, 75, 62, 33] //
    : [91, 77, 65, 46, 25]; //
  const stepToMultiplier = [1.25, 1.5, 2 , 3, 10];
  const allInBonus = 1.4;

  const hardKeyRef = useRef();
  const softKeyRef = useRef();
  const doubleKeyRef = useRef();
  const halfKeyRef = useRef();
  const maxKeyRef = useRef();

  const handleStepClick = () => {
    const randNum = Math.random() * 100;
    const currentStep = vars.stepNum - 1;

    if (randNum <= stepToChance[currentStep]) {
      // WINNER WINNER CHICKEN DINNER BITCH
      const updatedStatus = [...stepStatus];
      updatedStatus[currentStep] = "win";
      setStepStatus(updatedStatus);

      let mult = stepToMultiplier[currentStep];
      if (vars.allIn) mult = mult ** allInBonus;
      let newBet = roundTo(vars.bet * mult, 2);
      dispatch({ type: "setBet", new: newBet });

      if (vars.stepNum == steps) {
        setStepStatus(updatedStatus.map(() => "super-win"));
        statsDispatch({
          type: "setClimbSuperWins",
          new: stats.climbSuperWins + 1,
        });
        dispatch({ type: "boomStepNum" });
      } else {
        dispatch({ type: "incStepNum" });
      }
    } else {
      // Failed step
      const updatedStatus = [...stepStatus];
      updatedStatus[currentStep] = "lose";
      setStepStatus(updatedStatus);

      dispatch({ type: "setBet", new: 0 });
      dispatch({ type: "boomStepNum" });
    }
  };

  const resetGame = () => {
    dispatch({ type: "setBet", new: 10 });
    dispatch({ type: "resetStepNum" });
    setStepStatus(Array(steps).fill(""));
  };

  function hardKey() {
    console.log("yurt yurt");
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
      } else if (!stepStatus.includes("lose")) {
        switch (e.key) {
          case "j":
            return hardKeyRef.current.click();
          case "k":
            return softKeyRef.current.click();
        }
      } else {
        switch (e.key) {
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
    <climbVarsContext.Provider value={vars}>
      <climbVarsDispatchContext.Provider value={dispatch}>
        <div id="steps-div">
          {Array.from({ length: steps }, (_, i) => steps - i).map((step) => (
            <button
              key={step}
              className={`step ${stepStatus[step - 1]}`}
              id={`step-${step}`}
              onClick={handleStepClick}
              disabled={!vars.gameMode || vars.stepNum !== step}
              ref={
                vars.gameMode
                  ? step == vars.stepNum
                    ? hardKeyRef
                    : null
                  : null
              }
            >
              {stepToMultiplier[step - 1]}x
            </button>
          ))}
        </div>
        {vars.gameMode ? (
          <ClimbGameDiv resetGame={resetGame} softKey={softKeyRef} />
        ) : (
          <ClimbBetDiv
            hardKey={hardKeyRef}
            doubleKey={doubleKeyRef}
            halfKey={halfKeyRef}
            maxKey={maxKeyRef}
          />
        )}
      </climbVarsDispatchContext.Provider>
    </climbVarsContext.Provider>
  );
};

export default Climb;
