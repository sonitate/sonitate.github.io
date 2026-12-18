/** Return a new array sorted ascending by the numeric `order` field. */
export function byOrder<T extends { order: number }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => a.order - b.order);
}

/** Sort publications newest first; ties keep their original order. */
export function newestFirst<T extends { year: number }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => b.year - a.year);
}
