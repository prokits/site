export function labPlan(classSize: string | null, groupSize: string | null) {
  const students = Number(classSize)
  const group = Number(groupSize)
  if (![students, group].every(n => Number.isSafeInteger(n) && n > 0)) return null
  return { students, group, stations: Math.ceil(students / group) }
}
