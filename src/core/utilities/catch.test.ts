import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { catch as _catch } from './schema.ts';

await test('catch', async () => {
  const CatchString = _catch(string(), 'fallback');

  // 1. Returns valid value
  equal(CatchString.parse('hello'), 'hello');

  // 2. Returns fallback on invalid input
  equal(CatchString.parse(123), 'fallback');

  // 3. Async behavior
  equal(await CatchString.parseAsync('world'), 'world');
  equal(await CatchString.parseAsync(123), 'fallback');

  // 4. Catch as function
  const FnCatch = _catch(string(), ({ data }) => `invalid:${String(data)}`);

  equal(FnCatch.parse(123), 'invalid:123');

  // 5. Sync should throw if catch returns Promise
  const AsyncCatch = _catch(string(), async () => 'fallback');
  throws(() => AsyncCatch.parse(123));

  // 6. Async catch works
  equal(await AsyncCatch.parseAsync(123), 'fallback');
});
