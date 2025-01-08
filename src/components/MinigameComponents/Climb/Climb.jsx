import { createContext, useReducer, useState, useContext } from "react";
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
    ? [95, 85, 75, 65, 60] //
    : [92, 80, 68, 50, 40]; //
  const stepToMultiplier = [1.1, 1.25, 2, 3, 10];
  const allInBonus = 2;

  const handleStepClick = () => {
    const randNum = Math.random() * 100;
    const currentStep = vars.stepNum - 1;

    if (randNum <= stepToChance[currentStep]) {
      // WINNER WINNER CHICKEN DINNER BITCH
      const updatedStatus = [...stepStatus];
      updatedStatus[currentStep] = "win";
      setStepStatus(updatedStatus);

      let newBet = roundTo(vars.bet * stepToMultiplier[currentStep], 2);
      if (vars.allIn) newBet = roundTo(newBet * allInBonus, 2);
      dispatch({ type: "setBet", new: newBet });

      if (vars.stepNum == steps) {
        setStepStatus(updatedStatus.map(() => "super-win"));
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

  useEffect(() => {
    statsDispatch({ type: "incScore", increment: 2 })
  }, [stats.hardKey])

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
            >
              {stepToMultiplier[step - 1]}x
            </button>
          ))}
        </div>
        {vars.gameMode ? (
          <ClimbGameDiv resetGame={resetGame} />
        ) : (
          <ClimbBetDiv />
        )}
      </climbVarsDispatchContext.Provider>
    </climbVarsContext.Provider>
  );
};

export default Climb;
