import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { int64 } from './int64.ts';

await test('Int64Schema', async () => {
  const Int64Schema = int64();

  equal(Int64Schema.kind, 'Int64Schema');
  equal(Int64Schema.type, 'bigint');

  equal(Int64Schema.parse(-9223372036854775808n), -9223372036854775808n);
  equal(Int64Schema.parse(9223372036854775807n), 9223372036854775807n);

  equal(
    await Int64Schema.parseAsync(-9223372036854775808n),
    -9223372036854775808n,
  );
  equal(
    await Int64Schema.parseAsync(9223372036854775807n),
    9223372036854775807n,
  );

  throws(() => Int64Schema.parse(-9223372036854775809n));
  throws(() => Int64Schema.parse(9223372036854775808n));

  throws(() => Int64Schema.parse(3.14));
  throws(() => Int64Schema.parse('123'));
  throws(() => Int64Schema.parse(NaN));
  throws(() => Int64Schema.parse(Infinity));
});
