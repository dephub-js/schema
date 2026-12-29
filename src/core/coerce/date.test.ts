import { equal } from 'node:assert';
import { test } from 'node:test';

import { date } from './date.ts';

await test('DateSchemaCoerced', async () => {
  const now = new Date();
  const DateSchema = date();

  equal(DateSchema.kind, 'DateSchemaCoerced');
  equal(DateSchema.type, 'date');

  equal(DateSchema.parse(now).getTime(), now.getTime());
  equal((await DateSchema.parseAsync(now)).getTime(), now.getTime());

  const isoString = '2024-01-01T00:00:00.000Z';
  const parsedFromIso = DateSchema.parse(isoString);
  equal(parsedFromIso instanceof Date, true);
  equal(parsedFromIso.toISOString(), isoString);

  const timestamp = 1704067200000;
  const parsedFromTimestamp = DateSchema.parse(timestamp);
  equal(parsedFromTimestamp.getTime(), timestamp);
});
