import { deepEqual, equal, throws } from 'node:assert';
import test from 'node:test';

import { number } from '#/core/primitives/number/number.ts';
import { string } from '#/core/primitives/string/string.ts';
import { optional } from '#/core/utilities/schema.ts';

import { tuple } from './tuple.ts';

await test('TupleSchema', async () => {
  const SimpleTuple = tuple([string(), number()]);

  equal(SimpleTuple.kind, 'TupleSchema');
  equal(SimpleTuple.type, 'tuple');

  // 1. Validates fixed-length tuples
  const validData = ['hello', 42];
  deepEqual(SimpleTuple.parse(validData), validData);
  deepEqual(await SimpleTuple.parseAsync(validData), validData);

  // 2. Throws on incorrect length (too big/small)
  throws(() => SimpleTuple.parse(['hello']));
  throws(() => SimpleTuple.parse(['hello', 42, true]));

  // 3. Throws on invalid item types
  throws(() => SimpleTuple.parse([123, 42]));
  throws(() => SimpleTuple.parse(['hello', 'world']));

  // 4. Handles rest elements
  const TupleWithRest = tuple([string()]).rest(number());
  const restData = ['hello', 1, 2, 3];
  deepEqual(TupleWithRest.parse(restData), restData);
  throws(() => TupleWithRest.parse(['hello', 1, 'wrong']));

  // 5. Handles optional elements
  // Note: Your length logic calculates optStart based on OptionalSchema kind
  const OptionalTuple = tuple([string(), optional(number())]);
  deepEqual(OptionalTuple.parse(['hello', 42]), ['hello', 42]);
  deepEqual(OptionalTuple.parse(['hello']), ['hello', undefined]);

  // 6. Asynchronous validation with rest
  const AsyncTuple = tuple([number()]).rest(string());
  const asyncData = [1, 'a', 'b'];
  deepEqual(await AsyncTuple.parseAsync(asyncData), asyncData);

  // 7. Should throw on non-array types
  throws(() => SimpleTuple.parse({ 0: 'hello', 1: 42 }));
  throws(() => SimpleTuple.parse(null));
});
