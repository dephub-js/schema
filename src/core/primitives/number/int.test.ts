import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { int } from './int.ts';

await test('IntSchema', async () => {
  const IntSchema = int();

  equal(IntSchema.kind, 'IntSchema');
  equal(IntSchema.type, 'number');

  equal(IntSchema.parse(0), 0);
  equal(IntSchema.parse(123), 123);
  equal(IntSchema.parse(-123), -123);

  equal(await IntSchema.parseAsync(0), 0);
  equal(await IntSchema.parseAsync(123), 123);
  equal(await IntSchema.parseAsync(-123), -123);

  throws(() => IntSchema.parse(3.14));

  throws(() => IntSchema.parse('123'));
  throws(() => IntSchema.parse(NaN));
  throws(() => IntSchema.parse(Infinity));
});
