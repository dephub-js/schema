import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { int32 } from './int32.ts';

await test('Int32Schema', async () => {
  const Int32Schema = int32();

  equal(Int32Schema.kind, 'Int32Schema');
  equal(Int32Schema.type, 'number');

  equal(Int32Schema.parse(-2147483648), -2147483648);
  equal(Int32Schema.parse(2147483647), 2147483647);

  equal(await Int32Schema.parseAsync(-2147483648), -2147483648);
  equal(await Int32Schema.parseAsync(2147483647), 2147483647);

  throws(() => Int32Schema.parse(-2147483649));
  throws(() => Int32Schema.parse(2147483648));

  throws(() => Int32Schema.parse(3.14));

  throws(() => Int32Schema.parse('123'));
  throws(() => Int32Schema.parse(NaN));
  throws(() => Int32Schema.parse(Infinity));
});
