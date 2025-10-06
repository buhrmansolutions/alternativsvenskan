import { RESULTS_2024, RESULTS_2023 } from "@/constants"
import { getPoints } from "./getPoints"
import { getGoalDiff } from "./getGoalDiff"
import { sortTable } from "./sortTable"

export const useGetComparedToSameRoundLastYearTable = () => {
  const allGames2024 = RESULTS_2024.reduce((prev, curr) => {
    const sameRound2023 = RESULTS_2023[curr.round - 1]
    let points = prev
    curr.games.forEach((game) => {
      const homeTeamLastYear = sameRound2023.games
        .map((game2023) => {
          const { home, away } = game2023
          const name = game.home.new ? game.home.replaced.name : game.home.name

          if (home.name === name) {
            return {
              points: getPoints(game2023, "home"),
              goalDiff: getGoalDiff(game2023, "home"),
              goalsConceded: game2023.awayScore,
              goalsMade: game2023.homeScore,
            }
          }
          if (away.name === name) {
            return {
              points: getPoints(game2023, "away"),
              goalDiff: getGoalDiff(game2023, "away"),
              goalsConceded: game2023.homeScore,
              goalsMade: game2023.awayScore,
            }
          }
          return false
        })
        .filter(Boolean)[0]
      const awayTeamLastYear = sameRound2023.games
        .map((game2023) => {
          const { home, away } = game2023
          const name = game.away.new ? game.away.replaced.name : game.away.name

          if (home.name === name) {
            return {
              points: getPoints(game2023, "home"),
              goalDiff: getGoalDiff(game2023, "home"),
              goalsConceded: game2023.awayScore,
              goalsMade: game2023.homeScore,
            }
          }
          if (away.name === name) {
            return {
              points: getPoints(game2023, "away"),
              goalDiff: getGoalDiff(game2023, "away"),
              goalsConceded: game2023.homeScore,
              goalsMade: game2023.awayScore,
            }
          }
          return false
        })
        .filter(Boolean)[0]

      points[game.home.name] = {
        name: game.home.name,
        points:
          (points[game.home.name]?.points || 0) +
          (getPoints(game, "home") - homeTeamLastYear.points),
        goalDiff:
          (points[game.home.name]?.goalDiff || 0) +
          (getGoalDiff(game, "home") - homeTeamLastYear.goalDiff),
        // Nytt
        games: (points[game.home.name]?.games || 0) + 1,
        goalsMade:
          (points[game.home.name]?.goalsMade || 0) +
          game.homeScore -
          homeTeamLastYear.goalsMade,
        goalsConceded:
          (points[game.home.name]?.goalsConceded || 0) +
          game.awayScore -
          homeTeamLastYear.goalsConceded,
      }
      points[game.away.name] = {
        name: game.away.name,
        points:
          (points[game.away.name]?.points || 0) +
          (getPoints(game, "away") - awayTeamLastYear.points),
        goalDiff:
          (points[game.away.name]?.goalDiff || 0) +
          (getGoalDiff(game, "away") - awayTeamLastYear.goalDiff),
        // Nytt
        games: (points[game.away.name]?.games || 0) + 1,
        goalsMade:
          (points[game.away.name]?.goalsMade || 0) +
          game.awayScore -
          awayTeamLastYear.goalsMade,
        goalsConceded:
          (points[game.away.name]?.goalsConceded || 0) +
          game.homeScore -
          awayTeamLastYear.goalsConceded,
      }
    })
    return points
  }, {})
  return Object.values(allGames2024).sort(sortTable)
}
