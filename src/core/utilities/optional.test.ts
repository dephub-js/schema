import { equal, rejects, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { optional } from './schema.ts';

await test('optional', async () => {
  const OptionalString = optional(string());

  // 1. Accepts undefined
  equal(OptionalString.parse(undefined), undefined);

  // 2. Parses valid value
  equal(OptionalString.parse('hello'), 'hello');

  // 3. Throws on invalid input
  throws(() => OptionalString.parse(123));

  // 4. Async behavior
  equal(await OptionalString.parseAsync(undefined), undefined);
  equal(await OptionalString.parseAsync('world'), 'world');

  await rejects(() => OptionalString.parseAsync(123));

  // 5. Null should NOT be accepted
  throws(() => OptionalString.parse(null));
});
