import { equal } from 'node:assert';
import { test } from 'node:test';

import { tel } from './tel.ts';

await test('TelSchema', async () => {
  const data = '+14155552671';
  const TelSchema = tel();

  equal(TelSchema.kind, 'TelSchema');
  equal(TelSchema.type, 'string');

  equal(TelSchema.parse(data), data);
  equal(await TelSchema.parseAsync(data), data);

  equal(TelSchema.parse('+442071234567'), '+442071234567');
  equal(TelSchema.parse('+4915123456789'), '+4915123456789');
  equal(TelSchema.parse('+1234567'), '+1234567');
});
