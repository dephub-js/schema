import { equal, rejects, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { nonoptional, optional } from './schema.ts';

await test('nonoptional', async () => {
  const Base = optional(string());
  const NonOpt = nonoptional(Base);

  // 1. Accepts valid value
  equal(NonOpt.parse('hello'), 'hello');

  // 2. Rejects undefined even if inner allows it
  throws(() => NonOpt.parse(undefined));

  // 3. Throws on invalid input
  throws(() => NonOpt.parse(123));

  // 4. Async behavior
  equal(await NonOpt.parseAsync('world'), 'world');

  await rejects(() => NonOpt.parseAsync(undefined));
  await rejects(() => NonOpt.parseAsync(123));
});
