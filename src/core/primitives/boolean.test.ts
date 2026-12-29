import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { boolean } from './boolean.ts';

await test('BooleanSchema', async () => {
  const data = true;
  const BooleanSchema = boolean();

  equal(BooleanSchema.kind, 'BooleanSchema');

  equal(BooleanSchema.parse(data), data);
  equal(BooleanSchema.parse(false), false);
  equal(await BooleanSchema.parseAsync(data), data);

  throws(() => BooleanSchema.parse('true'));
  throws(() => BooleanSchema.parse(1));
  throws(() => BooleanSchema.parse(null));
  throws(() => BooleanSchema.parse(undefined));
});
