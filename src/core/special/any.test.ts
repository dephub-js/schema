import { equal } from 'node:assert';
import { test } from 'node:test';

import { any } from './any.ts';

await test('AnySchema', async () => {
  const AnySchema = any();

  equal(AnySchema.kind, 'AnySchema');
  equal(AnySchema.type, 'any');

  const values = [
    'string',
    123,
    true,
    null,
    undefined,
    { key: 'value' },
    [1, 2, 3],
    Symbol('test'),
    () => {},
  ];

  for (const value of values) {
    equal(AnySchema.parse(value), value);
    equal(await AnySchema.parseAsync(value), value);
  }
});
