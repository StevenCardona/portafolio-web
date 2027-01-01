/** Fails if a file of public/media weighs more than its limit (docs/context/assets/pipeline.md §4 and §5). */
import { globSync, statSync } from 'node:fs';

/** The first rule that matches a file gives its limit */
const limits = [
  { pattern: /^studio\//, kilobytes: 200 },
  { pattern: /^scenery\/dawn/, kilobytes: 150 },
  { pattern: /^scenery\//, kilobytes: 80 },
  { pattern: /^ai-tools\//, kilobytes: 10 },
  { pattern: /\.(mp4|webm)$/, kilobytes: 1536 },
  { pattern: /^projects\//, kilobytes: 150 },
];

const files = globSync('**/*.*', { cwd: 'public/media' }).map((file) => file.replaceAll('\\', '/'));
const problems = files.flatMap((file) => {
  const limit = limits.find(({ pattern }) => pattern.test(file));
  const kilobytes = statSync(`public/media/${file}`).size / 1024;

  if (!limit) {
    return [`${file}: its folder has no limit in scripts/checkMediaWeight.mjs`];
  }

  return kilobytes > limit.kilobytes
    ? [`${file}: ${Math.round(kilobytes)} KB, the limit is ${limit.kilobytes} KB`]
    : [];
});

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}

console.log(`${files.length} files within their limit`);
