import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { number } from '#/core/primitives/number/number.ts';
import { string } from '#/core/primitives/string/string.ts';

import { function as function_ } from './function.ts';

await test('FunctionSchema', async () => {
  const schema = function_({
    input: [string()],
    output: number(),
  });

  equal(schema.kind, 'FunctionSchema');
  equal(schema.type, 'function');

  // 1. Test Synchronous Validation
  const validFn = (name: string) => name.length;
  const wrapped = schema.parse(validFn);

  equal(wrapped('hello'), 5);
  throws(() => wrapped(123 as never));

  // 2. Test Return Value Validation
  const badReturnFn = (_: string) => 'not-a-number';
  const wrappedBad = schema.parse(badReturnFn);
  throws(() => wrappedBad('test'));

  // 3. Test Asynchronous Validation
  const asyncFn = async (n: number) => await Promise.resolve(n * 2);
  const asyncSchema = function_({
    input: [number()],
    output: number(),
  });
  const wrappedAsync = await asyncSchema.parseAsync(asyncFn);

  equal(await wrappedAsync(10), 20);

  // 4. Test Sync error when calling async function in sync parse
  const wrappedAsyncInSync = schema.parse(asyncFn);
  throws(() => wrappedAsyncInSync('test'));

  // 5. Test invalid data types
  throws(() => schema.parse('not a function'));
  throws(() => schema.parse(null));
});
