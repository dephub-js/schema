import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { uint32 } from './uint32.ts';

await test('UInt32Schema', async () => {
  const UInt32Schema = uint32();

  equal(UInt32Schema.kind, 'UInt32Schema');
  equal(UInt32Schema.type, 'number');

  equal(UInt32Schema.parse(0), 0);
  equal(UInt32Schema.parse(4294967295), 4294967295);

  equal(await UInt32Schema.parseAsync(0), 0);
  equal(await UInt32Schema.parseAsync(4294967295), 4294967295);

  throws(() => UInt32Schema.parse(-1));
  throws(() => UInt32Schema.parse(4294967296));

  throws(() => UInt32Schema.parse(3.14));

  throws(() => UInt32Schema.parse('123'));
  throws(() => UInt32Schema.parse(NaN));
  throws(() => UInt32Schema.parse(Infinity));
});
