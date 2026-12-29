import { equal } from 'node:assert';
import { test } from 'node:test';

import { nanoid } from './nanoid.ts';

await test('NanoIDSchema', async () => {
  const data = 'V1StGXR8_Z5jdHi6B-myT';
  const NanoIDSchema = nanoid();

  equal(NanoIDSchema.kind, 'NanoIDSchema');
  equal(NanoIDSchema.type, 'string');

  equal(NanoIDSchema.parse(data), data);
  equal(await NanoIDSchema.parseAsync(data), data);

  equal(NanoIDSchema.parse('4f39n98s9-9as8d7f6g5h'), '4f39n98s9-9as8d7f6g5h');
  equal(NanoIDSchema.parse('__-a1B2c3D4e5F6g7H8i9'), '__-a1B2c3D4e5F6g7H8i9');
});
