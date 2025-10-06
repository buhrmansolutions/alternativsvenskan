export const getGoalDiff = (game, team) => {
  if (team === "home") return game.homeScore - game.awayScore
  return game.awayScore - game.homeScore
}
