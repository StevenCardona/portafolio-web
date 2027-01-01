type Period = {
  /** YYYY-MM */
  start: string;
  /** null means today */
  end: string | null;
};

/** From the first role in a company to the last one, whatever their order is or if they overlap. */
export function getCompanyPeriod(roles: Period[]): Period {
  const starts = roles.map(({ start }) => start).toSorted();
  const ends = roles.flatMap(({ end }) => (end ? [end] : [])).toSorted();
  const isCurrent = ends.length < roles.length;

  return { start: starts[0] ?? '', end: isCurrent ? null : (ends.at(-1) ?? null) };
}
