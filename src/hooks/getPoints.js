export const getPoints = (game, team) => {
  if (game.homeScore === game.awayScore) return 1
  if (game.homeScore > game.awayScore && team === "home") return 3
  if (game.awayScore > game.homeScore && team === "away") return 3
  return 0
}
