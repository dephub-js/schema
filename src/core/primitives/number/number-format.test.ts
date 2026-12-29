import { equal } from 'node:assert';
import { test } from 'node:test';

import { numberFormat } from './number-format.ts';

await test('NumberFormatSchema', async () => {
  const data = -2147483648;
  const NumberFormatSchema = numberFormat('int32');

  equal(NumberFormatSchema.kind, 'NumberSchema');
  equal(NumberFormatSchema.type, 'number');

  equal(NumberFormatSchema.parse(data), data);
  equal(await NumberFormatSchema.parseAsync(data), data);

  equal(
    NumberFormatSchema.clone().clone().safeParse(2147483648).error?.issues
      .length,
    1,
  );
});
