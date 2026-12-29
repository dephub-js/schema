import { equal } from 'node:assert';
import { test } from 'node:test';

import { bigintFormat } from './bigint-format.ts';

await test('BigIntFormatSchema', async () => {
  const data = 123n;
  const BigIntFormatSchema = bigintFormat('int64');

  equal(BigIntFormatSchema.kind, 'BigIntSchema');
  equal(BigIntFormatSchema.type, 'bigint');

  equal(BigIntFormatSchema.parse(data), data);
  equal(await BigIntFormatSchema.parseAsync(data), data);

  equal(
    BigIntFormatSchema.clone().clone().safeParse(-9223372036854775809n).error
      ?.issues.length,
    1,
  );
});
