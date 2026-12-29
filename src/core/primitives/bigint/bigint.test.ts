import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { bigint } from './bigint.ts';

await test('BigIntSchema', async () => {
  const BigIntSchema = bigint();

  equal(BigIntSchema.kind, 'BigIntSchema');
  equal(BigIntSchema.type, 'bigint');

  equal(BigIntSchema.parse(0n), 0n);
  equal(BigIntSchema.parse(123n), 123n);
  equal(BigIntSchema.parse(-123n), -123n);

  equal(await BigIntSchema.parseAsync(0n), 0n);
  equal(await BigIntSchema.parseAsync(123n), 123n);
  equal(await BigIntSchema.parseAsync(-123n), -123n);

  throws(() => BigIntSchema.parse(0));
  throws(() => BigIntSchema.parse('123'));
  throws(() => BigIntSchema.parse(3.14));
  throws(() => BigIntSchema.parse(NaN));
  throws(() => BigIntSchema.parse(Infinity));
});
