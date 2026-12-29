import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { date } from './date.ts';

await test('DateSchema', async () => {
  const now = new Date();
  const DateSchema = date();

  equal(DateSchema.kind, 'DateSchema');
  equal(DateSchema.type, 'date');

  equal(DateSchema.parse(now), now);
  equal(await DateSchema.parseAsync(now), now);

  throws(() => DateSchema.parse('2024-01-01'));
  throws(() => DateSchema.parse(1713888000000));
  throws(() => DateSchema.parse(null));
  throws(() => DateSchema.parse({}));
});
