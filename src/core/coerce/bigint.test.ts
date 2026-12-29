import { equal } from 'node:assert';
import { test } from 'node:test';

import { bigint } from './bigint.ts';

await test('BigIntSchemaCoerced', async () => {
  const data = 100n;
  const BigIntSchema = bigint();

  equal(BigIntSchema.kind, 'BigIntSchemaCoerced');
  equal(BigIntSchema.type, 'bigint');

  equal(BigIntSchema.parse(data), data);
  equal(await BigIntSchema.parseAsync(data), data);

  equal(BigIntSchema.parse('123'), 123n);
  equal(BigIntSchema.parse(456), 456n);
  equal(BigIntSchema.parse(true), 1n);
  equal(BigIntSchema.parse(false), 0n);
});
