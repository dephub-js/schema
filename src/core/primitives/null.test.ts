import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { null as null_ } from './null.ts';

await test('NullSchema', async () => {
  const data = null;
  const NullSchema = null_();

  equal(NullSchema.kind, 'NullSchema');

  equal(NullSchema.parse(data), data);
  equal(await NullSchema.parseAsync(data), data);

  throws(() => NullSchema.parse(undefined));
  throws(() => NullSchema.parse(false));
  throws(() => NullSchema.parse(0));
  throws(() => NullSchema.parse('null'));
  throws(() => NullSchema.parse({}));
});
