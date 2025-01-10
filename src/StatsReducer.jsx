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
    case "hardKeyClick":
      return { ...stats, hardKey: !stats.hardKey };
    case "setHardKey":
      return { ...stats, hardkey: action.function };
  }
}
