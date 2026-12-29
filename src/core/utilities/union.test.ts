import { equal, rejects, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { union } from './schema.ts';

await test('union', async () => {
  const UnionString = union([string(), string()]);

  // 1. Accepts valid value
  equal(UnionString.parse('hello'), 'hello');

  // 2. Throws when all options fail
  throws(() => UnionString.parse(123));

  // 3. Async behavior
  equal(await UnionString.parseAsync('world'), 'world');

  await rejects(() => UnionString.parseAsync(123));

  // 4. Returns first successful match
  const FirstMatch = union([
    string().transform((s) => s.toUpperCase()),
    string().transform((s) => `x-${s}`),
  ]);

  equal(FirstMatch.parse('a'), 'A');
});
