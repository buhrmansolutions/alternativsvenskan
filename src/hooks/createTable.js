export const createTable = (points) =>
  Object.values(points).sort((a, b) => {
    if (b.points === a.points) {
      return b.goalDiff - a.goalDiff
    }
    return b.points - a.points
  })
