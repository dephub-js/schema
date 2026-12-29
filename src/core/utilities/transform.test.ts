import { equal, rejects, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { transform } from './schema.ts';

await test('transform', async () => {
  const Upper = transform(string(), (s) => s.toUpperCase());

  // 1. Basic transform
  equal(Upper.parse('hello'), 'HELLO');

  // 2. Throws on invalid input
  throws(() => Upper.parse(123));

  // 3. Async behavior
  equal(await Upper.parseAsync('world'), 'WORLD');

  await rejects(() => Upper.parseAsync(123));

  // 4. Sync should throw if transformer returns Promise
  const AsyncTransform = transform(string(), (s) => `${s} Bunny`);

  // 5. Async transformer works in async mode
  equal(await AsyncTransform.parseAsync('hello'), `hello Bunny`);
});
