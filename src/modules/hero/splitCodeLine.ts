export type CodePart = {
  kind: 'keyword' | 'comment' | 'identifier' | 'string' | 'plain';
  text: string;
  /** Position in the line */
  start: number;
};

const partPattern =
  /(?<comment>\/\/.*)|(?<string>'[^']*')|(?<keyword>\b(?:const|export|default)\b)|(?<identifier>\bsteven\b)|(?<plain>.+?(?=\/\/|'|\b(?:const|export|default|steven)\b|$))/g;

/** Splits a line of the profile file into coloured parts. It only knows the syntax of that file. */
export function splitCodeLine(line: string): CodePart[] {
  return [...line.matchAll(partPattern)].map((match) => {
    const { comment, string, keyword, identifier } = match.groups ?? {};
    const text = match[0];
    const start = match.index;

    if (comment) {
      return { kind: 'comment', text, start };
    }

    if (string) {
      return { kind: 'string', text, start };
    }

    if (keyword) {
      return { kind: 'keyword', text, start };
    }

    return { kind: identifier ? 'identifier' : 'plain', text, start };
  });
}
