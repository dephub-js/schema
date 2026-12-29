import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { prefault } from './schema.ts';

await test('prefault', async () => {
  const PrefaultString = prefault(string(), 'fallback');

  // 1. Uses prefault when undefined
  equal(PrefaultString.parse(undefined), 'fallback');

  // 2. Uses provided value
  equal(PrefaultString.parse('hello'), 'hello');

  // 3. Throws on invalid input
  throws(() => PrefaultString.parse(123));

  // 4. Async behavior
  equal(await PrefaultString.parseAsync(undefined), 'fallback');
  equal(await PrefaultString.parseAsync('world'), 'world');

  // 5. Prefault still goes through parsing (transform applies)
  const Trimmed = prefault(
    string().transform((s) => s.trim()),
    '  fallback  ',
  );

  equal(Trimmed.parse(undefined), 'fallback');

  // 6. Null should NOT trigger prefault
  throws(() => PrefaultString.parse(null));
});
