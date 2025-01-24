import { roundTo } from "./App";

export function StatsReducer(stats, action) {
  switch (action.type) {
    case "setScore":
      return { ...stats, score: action.new };
    case "incScore":
      return { ...stats, score: roundTo(stats.score + action.increment, 2) };
    case "decScore":
      return { ...stats, score: roundTo(stats.score - action.decrement, 2) };
    case "setCurGame":
      return { ...stats, curGame: action.new };
    case "setEasyMode":
      return { ...stats, easyMode: action.new };
    case "unlockGame":
      return {
        ...stats,
        unlockedGames: [...stats.unlockedGames, action.new],
      };
    case "setClickerPower":
      return { ...stats, clickerPower: action.new };
    case "setXp":
      return { ...stats, xp: action.new };
    case "incXp":
      return { ...stats, xp: roundTo(stats.xp + action.increment, 2) };
    case "setLevel":
      return { ...stats, level: action.new };
    case "setCurObjective":
      return { ...stats, curObjective: action.new };
    case "setStackHeight":
      return { ...stats, stackHeight: action.new };
    case "setStackWorth":
      return { ...stats, stackWorth: action.new };
    case "setClimbSuperWins":
      return { ...stats, climbSuperWins: action.new };
    case "setMinesWins":
      return { ...stats, minesWins: action.new };
    case "setBlackjackWins":
      return { ...stats, blackjackWins: action.new };
    case "setPlinkoSuperWins":
      return { ...stats, plinkoSuperWins: action.new };
    case "setHiloCardBest":
      return { ...stats, hiloCardBest: action.new };
  }
}
