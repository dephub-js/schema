import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { number } from '#/core/primitives/number/number.ts';
import { string } from '#/core/primitives/string/string.ts';

import { map } from './map.ts';

await test('MapSchema', async () => {
  const KeySchema = string();
  const ValueSchema = number();
  const MapSchema = map(KeySchema, ValueSchema);

  equal(MapSchema.kind, 'MapSchema');
  equal(MapSchema.type, 'map');

  // 1. Validates Map objects
  const validMap = new Map([
    ['a', 1],
    ['b', 2],
  ]);
  const result = MapSchema.parse(validMap);
  equal(result.size, 2);
  equal(result.get('a'), 1);

  // 2. Validates Map objects asynchronously
  const asyncResult = await MapSchema.parseAsync(validMap);
  equal(asyncResult.size, 2);

  // 3. Throws on invalid Key types
  const invalidKeyMap = new Map([[123, 1]]);
  throws(() => MapSchema.parse(invalidKeyMap));

  // 4. Throws on invalid Value types
  const invalidValueMap = new Map([['a', 'not-a-number']]);
  throws(() => MapSchema.parse(invalidValueMap));

  // 5. Size constraints: min
  const MinSchema = map(string(), number()).min(2);
  equal(
    MinSchema.parse(
      new Map([
        ['a', 1],
        ['b', 2],
      ]),
    ).size,
    2,
  );
  throws(() => MinSchema.parse(new Map([['a', 1]])));

  // 6. Size constraints: max
  const MaxSchema = map(string(), number()).max(1);
  equal(MaxSchema.parse(new Map([['a', 1]])).size, 1);
  throws(() =>
    MaxSchema.parse(
      new Map([
        ['a', 1],
        ['b', 2],
      ]),
    ),
  );

  // 7. Size constraints: nonempty
  const NonEmptySchema = map(string(), number()).nonempty();
  equal(NonEmptySchema.parse(new Map([['a', 1]])).size, 1);
  throws(() => NonEmptySchema.parse(new Map()));

  // 8. Size constraints: size (exact)
  const ExactSchema = map(string(), number()).size(2);
  equal(
    ExactSchema.parse(
      new Map([
        ['a', 1],
        ['b', 2],
      ]),
    ).size,
    2,
  );
  throws(() => ExactSchema.parse(new Map([['a', 1]])));
  throws(() =>
    ExactSchema.parse(
      new Map([
        ['a', 1],
        ['b', 2],
        ['c', 3],
      ]),
    ),
  );

  // 9. Should throw on non-Map types
  throws(() => MapSchema.parse({ a: 1 }));
  throws(() => MapSchema.parse([['a', 1]]));
  throws(() => MapSchema.parse(null));
});
