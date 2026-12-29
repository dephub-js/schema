import { equal, rejects, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { readonly } from './schema.ts';

await test('readonly', async () => {
  const ReadonlyString = readonly(string());

  // 1. Parses valid value
  const result = ReadonlyString.parse('hello');
  equal(result, 'hello');

  // 2. Result should be frozen (primitives are fine, just ensure no crash)
  equal(Object.isFrozen(result), true);

  // 3. Throws on invalid input
  throws(() => ReadonlyString.parse(123));

  // 4. Async behavior
  const asyncResult = await ReadonlyString.parseAsync('world');
  equal(asyncResult, 'world');
  equal(Object.isFrozen(asyncResult), true);

  await rejects(() => ReadonlyString.parseAsync(123));
});
