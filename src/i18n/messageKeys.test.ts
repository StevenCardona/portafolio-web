import { describe, expect, it } from 'vitest';
import english from '../../messages/en.json';
import spanish from '../../messages/es.json';

type MessageTree = { [key: string]: string | MessageTree };

function listMessages(tree: MessageTree, prefix = ''): [key: string, text: string][] {
  return Object.entries(tree).flatMap(([name, value]) => {
    const key = `${prefix}${name}`;

    return typeof value === 'string' ? [[key, value]] : listMessages(value, `${key}.`);
  });
}

const spanishMessages = listMessages(spanish);
const englishMessages = listMessages(english);

describe('messages', () => {
  it('has the same keys in Spanish and English', () => {
    const spanishKeys = spanishMessages.map(([key]) => key);
    const englishKeys = englishMessages.map(([key]) => key);

    expect(englishKeys).toEqual(spanishKeys);
  });

  it('has no empty text', () => {
    const allMessages = [...spanishMessages, ...englishMessages];
    const emptyKeys = allMessages.filter(([, text]) => text.trim() === '').map(([key]) => key);

    expect(emptyKeys).toEqual([]);
  });
});
