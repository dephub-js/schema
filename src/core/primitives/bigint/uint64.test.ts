import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { uint64 } from './uint64.ts';

await test('UInt64Schema', async () => {
  const UInt64Schema = uint64();

  equal(UInt64Schema.kind, 'UInt64Schema');
  equal(UInt64Schema.type, 'bigint');

  equal(UInt64Schema.parse(0n), 0n);
  equal(UInt64Schema.parse(18446744073709551615n), 18446744073709551615n);

  equal(await UInt64Schema.parseAsync(0n), 0n);
  equal(
    await UInt64Schema.parseAsync(18446744073709551615n),
    18446744073709551615n,
  );

  throws(() => UInt64Schema.parse(-1n));
  throws(() => UInt64Schema.parse(18446744073709551616n));

  throws(() => UInt64Schema.parse(3.14));
  throws(() => UInt64Schema.parse('123'));
  throws(() => UInt64Schema.parse(NaN));
  throws(() => UInt64Schema.parse(Infinity));
});
