/** Months between two dates written as YYYY-MM. Both count, as in LinkedIn: March to May are 3. */
export function countMonths(start: string, end: string): number {
  const [startYear = 0, startMonth = 0] = start.split('-').map(Number);
  const [endYear = 0, endMonth = 0] = end.split('-').map(Number);

  return (endYear - startYear) * 12 + endMonth - startMonth + 1;
}
