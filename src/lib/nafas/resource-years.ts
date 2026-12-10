// BugHerd #83: only years that have posters get a tab; newer years appear with their content.
export function getResourceYears(items: { year: number }[]): number[] {
  return [...new Set(items.map(item => item.year))].sort((a, b) => b - a);
}
