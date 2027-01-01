type JsonLdProps = {
  /** Objects of schema.org, built from content/ */
  graph: { '@type': string; [property: string]: unknown }[];
};

/** Structured data for search engines. */
export function JsonLd({ graph }: JsonLdProps) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  // "<" could close the script
  const safeJson = json.replaceAll('<', '\\u003c');

  return <script type="application/ld+json">{safeJson}</script>;
}
