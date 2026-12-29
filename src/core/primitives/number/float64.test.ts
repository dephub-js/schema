import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { float64 } from './float64.ts';

await test('Float64Schema', async () => {
  const Float64Schema = float64();

  equal(Float64Schema.kind, 'Float64Schema');
  equal(Float64Schema.type, 'number');

  equal(Float64Schema.parse(0), 0);
  equal(Float64Schema.parse(3.14), 3.14);
  equal(Float64Schema.parse(-3.14), -3.14);

  equal(await Float64Schema.parseAsync(0), 0);
  equal(await Float64Schema.parseAsync(3.14), 3.14);
  equal(await Float64Schema.parseAsync(-3.14), -3.14);

  throws(() => Float64Schema.parse('123'));
  throws(() => Float64Schema.parse(NaN));
  throws(() => Float64Schema.parse(Infinity));
});
