import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { set } from './set.ts';

await test('SetSchema', async () => {
  const ValueSchema = string();
  const SetSchema = set(ValueSchema);

  equal(SetSchema.kind, 'SetSchema');
  equal(SetSchema.type, 'set');

  // 1. Validates Set objects
  const validSet = new Set(['a', 'b']);
  const result = SetSchema.parse(validSet);
  equal(result.size, 2);
  equal(result.has('a'), true);

  // 2. Validates Set objects asynchronously
  const asyncResult = await SetSchema.parseAsync(validSet);
  equal(asyncResult.size, 2);

  // 3. Throws on invalid item types
  const invalidSet = new Set([123, 'a']);
  throws(() => SetSchema.parse(invalidSet));

  // 4. Size constraints: min
  const MinSchema = set(string()).min(2);
  equal(MinSchema.parse(new Set(['a', 'b'])).size, 2);
  throws(() => MinSchema.parse(new Set(['a'])));

  // 5. Size constraints: max
  const MaxSchema = set(string()).max(1);
  equal(MaxSchema.parse(new Set(['a'])).size, 1);
  throws(() => MaxSchema.parse(new Set(['a', 'b'])));

  // 6. Size constraints: nonempty
  const NonEmptySchema = set(string()).nonempty();
  equal(NonEmptySchema.parse(new Set(['a'])).size, 1);
  throws(() => NonEmptySchema.parse(new Set()));

  // 7. Size constraints: size (exact)
  const ExactSchema = set(string()).size(2);
  equal(ExactSchema.parse(new Set(['a', 'b'])).size, 2);
  throws(() => ExactSchema.parse(new Set(['a'])));
  throws(() => ExactSchema.parse(new Set(['a', 'b', 'c'])));

  // 8. Should throw on non-Set types
  throws(() => SetSchema.parse(['a', 'b'])); // Array is not a Set
  throws(() => SetSchema.parse({ a: 'a' }));
  throws(() => SetSchema.parse(null));
  throws(() => SetSchema.parse(undefined));
});
