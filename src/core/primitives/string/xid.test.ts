import { equal } from 'node:assert';
import { test } from 'node:test';

import { xid } from './xid.ts';

await test('XIDSchema', async () => {
  const data = 'btv8mo7696f8c7nkjeb0';
  const XIDSchema = xid();

  equal(XIDSchema.kind, 'XIDSchema');
  equal(XIDSchema.type, 'string');

  equal(XIDSchema.parse(data), data);
  equal(await XIDSchema.parseAsync(data), data);

  equal(XIDSchema.parse('9m4e2mr0ui3e8a215n4g'), '9m4e2mr0ui3e8a215n4g');
  equal(XIDSchema.parse('00000000000000000000'), '00000000000000000000');
  equal(XIDSchema.parse('vvvvvvvvvvvvvvvvvvvv'), 'vvvvvvvvvvvvvvvvvvvv');
});
