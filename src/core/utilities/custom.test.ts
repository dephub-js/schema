import { deepEqual, equal, throws } from 'node:assert';
import { test } from 'node:test';

import { isNumber } from '#internal/is/number.ts';

import { custom } from './custom.ts';

await test('CustomSchema', async () => {
  // 1. Basic validation (synchronous)
  const isString = (val: unknown) => typeof val === 'string';
  const StringSchema = custom<string>(isString);

  equal(StringSchema.kind, 'CustomSchema');
  equal(StringSchema.type, 'custom');
  equal(StringSchema.parse('hello'), 'hello');
  throws(() => StringSchema.parse(123));

  // 2. Validation with custom message
  const positiveSchema = custom<number>((val) => {
    if (isNumber(val)) {
      return val > 0;
    }
    return false;
  }, 'Value must be positive');

  equal(positiveSchema.parse(10), 10);
  throws(() => positiveSchema.parse(-5));

  // 3. Asynchronous validation
  const asyncSchema = custom<number>(async (val) => {
    await new Promise((resolve) => setTimeout(resolve, 10));
    return val === 42;
  });

  equal(await asyncSchema.parseAsync(42), 42);

  try {
    await asyncSchema.parseAsync(10);
    throw new Error('Should have thrown');
  } catch {
    //
  }

  // 4. Test Sync error when passing async function to sync parse
  const wrappedAsyncInSync = custom(async () => await Promise.resolve(true));
  throws(() => wrappedAsyncInSync.parse('any'));

  // 5. Test empty custom schema (defaults to passing everything)
  const emptySchema = custom();
  deepEqual(emptySchema.parse({ any: 'thing' }), { any: 'thing' });
});
