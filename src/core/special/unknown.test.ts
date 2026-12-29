import { equal } from 'node:assert';
import { test } from 'node:test';

import { unknown } from './unknown.ts';

await test('UnknownSchema', async () => {
  const UnknownSchema = unknown();

  equal(UnknownSchema.kind, 'UnknownSchema');
  equal(UnknownSchema.type, 'unknown');

  const values = [
    'hello',
    42,
    { a: 1 },
    [1, 2, 3],
    true,
    null,
    undefined,
    Symbol('foo'),
    NaN,
  ];

  for (const value of values) {
    equal(UnknownSchema.parse(value), value);
    equal(await UnknownSchema.parseAsync(value), value);
  }
});
