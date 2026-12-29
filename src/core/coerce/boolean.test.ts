import { equal } from 'node:assert';
import { test } from 'node:test';

import { boolean } from './boolean.ts';

await test('BooleanSchemaCoerced', async () => {
  const data = true;
  const BooleanSchema = boolean();

  equal(BooleanSchema.kind, 'BooleanSchemaCoerced');
  equal(BooleanSchema.type, 'boolean');

  equal(BooleanSchema.parse(data), data);
  equal(await BooleanSchema.parseAsync(data), data);

  equal(BooleanSchema.parse(1), true);
  equal(BooleanSchema.parse(0), false);
  equal(BooleanSchema.parse('true'), true);
  equal(BooleanSchema.parse(''), false);
  equal(BooleanSchema.parse(null), false);
  equal(BooleanSchema.parse(undefined), false);
});
