import { createContext, useReducer, useState } from "react";
import "./Climb.css";
import ClimbBetDiv from "./ClimbBetDiv";
import ClimbGameDiv from "./ClimbGameDiv";

const initialClimbVars = {
  gameMode: false,
  bet: 10,
  stepNum: 1,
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
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

const Climb = ({
  steps = 5,
  stepToChance = [88, 80, 60, 40, 50],
  stepToMultiplier = [1.1, 1.25, 2, 3, 10],
}) => {
  const [vars, dispatch] = useReducer(climbGameReducer, initialClimbVars);
  const [stepStatus, setStepStatus] = useState(Array(steps).fill(""));

  const handleStepClick = () => {
    const randNum = Math.random() * 100;
    const currentStep = vars.stepNum - 1;

    if (randNum <= stepToChance[currentStep]) {
      // WINNER WINNER CHICKEN DINNER BITCH
      const updatedStatus = [...stepStatus];
      updatedStatus[currentStep] = "win";
      setStepStatus(updatedStatus);

      const newBet =
        Math.round(vars.bet * stepToMultiplier[currentStep] * 100) / 100;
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
