import { equal, rejects, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { exactOptional } from './schema.ts';

await test('exactOptional', async () => {
  const Exact = exactOptional(string());

  // 1. Parses valid value
  equal(Exact.parse('hello'), 'hello');

  // 2. Does NOT allow undefined (unlike optional)
  throws(() => Exact.parse(undefined));

  // 3. Throws on invalid input
  throws(() => Exact.parse(123));

  // 4. Async behavior
  equal(await Exact.parseAsync('world'), 'world');

  await rejects(() => Exact.parseAsync(undefined));
  await rejects(() => Exact.parseAsync(123));
});
