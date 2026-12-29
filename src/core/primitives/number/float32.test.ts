import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { float32 } from './float32.ts';

await test('Float32Schema', async () => {
  const Float32Schema = float32();

  equal(Float32Schema.kind, 'Float32Schema');
  equal(Float32Schema.type, 'number');

  equal(Float32Schema.parse(0), 0);
  equal(Float32Schema.parse(3.14), 3.14);
  equal(Float32Schema.parse(-3.14), -3.14);

  equal(await Float32Schema.parseAsync(0), 0);
  equal(await Float32Schema.parseAsync(3.14), 3.14);
  equal(await Float32Schema.parseAsync(-3.14), -3.14);

  throws(() => Float32Schema.parse('123'));
  throws(() => Float32Schema.parse(NaN));
  throws(() => Float32Schema.parse(Infinity));
});
