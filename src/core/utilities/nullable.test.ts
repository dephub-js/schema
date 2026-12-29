import { equal, rejects, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { nullable } from './schema.ts';

await test('nullable', async () => {
  const NullableString = nullable(string());

  // 1. Accepts null
  equal(NullableString.parse(null), null);

  // 2. Parses valid value
  equal(NullableString.parse('hello'), 'hello');

  // 3. Throws on invalid input
  throws(() => NullableString.parse(123));

  // 4. Async behavior
  equal(await NullableString.parseAsync(null), null);
  equal(await NullableString.parseAsync('world'), 'world');

  await rejects(() => NullableString.parseAsync(123));

  // 5. Undefined should NOT be accepted
  throws(() => NullableString.parse(undefined));
});
