// https://footystats.org/se/sweden/allsvenskan/fixtures

const rounds = Array.from(
  document.getElementsByClassName("matches-table")
).sort(
  (a, b) =>
    a.getElementsByClassName("match-time-soon")[0].dataset.matchTime -
    b.getElementsByClassName("match-time-soon")[0].dataset.matchTime
)

const results = rounds.map((round, index) => ({
  round: index + 1,
  games: Array.from(round.getElementsByClassName("match complete")).map(
    (match) => {
      const [homeTeam] =
        match.getElementsByClassName("team-home")[0]?.innerText.split("\n") ||
        []
      const [awayTeam] =
        match.getElementsByClassName("team-away")[0]?.innerText.split("\n") ||
        []
      const [homeScore, awayScore] =
        match.getElementsByClassName("ft-score")[0]?.innerText.split(" - ") ||
        []
      return {
        home: homeTeam,
        away: awayTeam,
        homeScore: parseInt(homeScore),
        awayScore: parseInt(awayScore),
      }
    }
  ),
}))
