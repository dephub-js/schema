import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { never } from './never.ts';

await test('NeverSchema', async () => {
  const NeverSchema = never();

  equal(NeverSchema.kind, 'NeverSchema');
  equal(NeverSchema.type, 'never');

  const values = [
    'string',
    123,
    true,
    null,
    undefined,
    { key: 'value' },
    [1, 2, 3],
    Symbol('test'),
    NaN,
  ];

  for (const value of values) {
    throws(() => NeverSchema.parse(value));

    try {
      await NeverSchema.parseAsync(value);
      throw new Error('parseAsync should have thrown');
    } catch {
      //
    }
  }
});
