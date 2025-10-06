import { RESULTS_2024 } from "@/constants"
import { getPoints } from "./getPoints"
import { getGoalDiff } from "./getGoalDiff"
import { sortTable } from "./sortTable"

export const useGetRealgrassTable = (results = RESULTS_2024) => {
  const allGames = results.reduce((prev, curr) => [...prev, ...curr.games], [])
  const allPoints = allGames.reduce((prev, curr) => {
    if (!curr.home.grass) return prev
    return {
      ...prev,
      [curr.home.name]: {
        name: curr.home.name,
        points: (prev[curr.home.name]?.points || 0) + getPoints(curr, "home"),
        goalDiff:
          (prev[curr.home.name]?.goalDiff || 0) + getGoalDiff(curr, "home"),
        games: (prev[curr.home.name]?.games || 0) + 1,
        goalsMade: (prev[curr.home.name]?.goalsMade || 0) + curr.homeScore,
        goalsConceded:
          (prev[curr.home.name]?.goalsConceded || 0) + curr.awayScore,
      },
      [curr.away.name]: {
        name: curr.away.name,
        points: (prev[curr.away.name]?.points || 0) + getPoints(curr, "away"),
        goalDiff:
          (prev[curr.away.name]?.goalDiff || 0) + getGoalDiff(curr, "away"),
        games: (prev[curr.away.name]?.games || 0) + 1,
        goalsMade: (prev[curr.away.name]?.goalsMade || 0) + curr.awayScore,
        goalsConceded:
          (prev[curr.away.name]?.goalsConceded || 0) + curr.homeScore,
      },
    }
  }, {})

  return Object.values(allPoints).sort(sortTable)
}
