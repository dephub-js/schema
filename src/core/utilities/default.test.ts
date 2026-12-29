import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { default as _default } from './schema.ts';

await test('default', async () => {
  const DefaultString = _default(string(), 'fallback');

  // 1. Uses default when undefined
  equal(DefaultString.parse(undefined), 'fallback');

  // 2. Uses provided value
  equal(DefaultString.parse('hello'), 'hello');

  // 3. Throws on invalid input
  throws(() => DefaultString.parse(123));

  // 4. Async behavior
  equal(await DefaultString.parseAsync(undefined), 'fallback');
  equal(await DefaultString.parseAsync('world'), 'world');

  // 5. Null should NOT trigger default
  throws(() => DefaultString.parse(null));
});
