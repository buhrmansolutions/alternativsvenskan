export const sortTable = (a, b) => {
  if (b.points === a.points) return b.goalDiff - a.goalDiff
  return b.points - a.points
}
