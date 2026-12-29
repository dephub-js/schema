import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { nan } from './nan.ts';

await test('NaNSchema', async () => {
  const data = NaN;
  const NaNSchema = nan();

  equal(NaNSchema.kind, 'NaNSchema');
  equal(NaNSchema.type, 'nan');

  const result = NaNSchema.parse(data);
  equal(Number.isNaN(result), true);

  const asyncResult = await NaNSchema.parseAsync(data);
  equal(Number.isNaN(asyncResult), true);

  throws(() => NaNSchema.parse(123));
  throws(() => NaNSchema.parse(0));
  throws(() => NaNSchema.parse('NaN'));
  throws(() => NaNSchema.parse(null));
  throws(() => NaNSchema.parse(undefined));
});
