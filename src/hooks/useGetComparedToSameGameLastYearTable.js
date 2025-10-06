import { RESULTS_2024, RESULTS_2023 } from "@/constants"
import { getPoints } from "./getPoints"
import { getGoalDiff } from "./getGoalDiff"
import { sortTable } from "./sortTable"

export const useGetComparedToSameGameLastYearTable = () => {
  const allGames2024 = RESULTS_2024.reduce((prev, curr) => {
    let points = prev
    const allGames2023 = RESULTS_2023.reduce(
      (prev, curr) => [...prev, ...curr.games],
      []
    )

    curr.games.forEach((game) => {
      const sameGameLastYear = allGames2023.find((game2023) => {
        const { home, away } = game2023
        const homeName = game.home.new
          ? game.home.replaced.name
          : game.home.name
        const awayName = game.away.new
          ? game.away.replaced.name
          : game.away.name

        if (homeName !== home.name || awayName !== away.name) return false

        return true
      })

      points[game.home.name] = {
        name: game.home.name,
        points:
          (points[game.home.name]?.points || 0) +
          (getPoints(game, "home") - getPoints(sameGameLastYear, "home")),
        goalDiff:
          (points[game.home.name]?.goalDiff || 0) +
          (getGoalDiff(game, "home") - getGoalDiff(sameGameLastYear, "home")),
        games: (points[game.home.name]?.games || 0) + 1,
        goalsMade:
          (points[game.home.name]?.goalsMade || 0) +
          game.homeScore -
          sameGameLastYear.homeScore,
        goalsConceded:
          (points[game.home.name]?.goalsConceded || 0) +
          game.awayScore -
          sameGameLastYear.awayScore,
      }
      points[game.away.name] = {
        name: game.away.name,
        points:
          (points[game.away.name]?.points || 0) +
          (getPoints(game, "away") - getPoints(sameGameLastYear, "away")),
        goalDiff:
          (points[game.away.name]?.goalDiff || 0) +
          (getGoalDiff(game, "away") - getGoalDiff(sameGameLastYear, "away")),
        games: (points[game.away.name]?.games || 0) + 1,
        goalsMade:
          (points[game.away.name]?.goalsMade || 0) +
          game.awayScore -
          sameGameLastYear.awayScore,
        goalsConceded:
          (points[game.away.name]?.goalsConceded || 0) +
          game.homeScore -
          sameGameLastYear.homeScore,
      }
    })
    return points
  }, {})
  return Object.values(allGames2024).sort(sortTable)
}
