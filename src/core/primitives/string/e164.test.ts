import { equal } from 'node:assert';
import { test } from 'node:test';

import { e164 } from './e164.ts';

await test('E164Schema', async () => {
  const data = '+14155552671';
  const E164Schema = e164();

  equal(E164Schema.kind, 'E164Schema');
  equal(E164Schema.type, 'string');

  equal(E164Schema.parse(data), data);
  equal(await E164Schema.parseAsync(data), data);

  // Testing various E.164 compliant formats
  equal(E164Schema.parse('+442071234567'), '+442071234567');
  equal(E164Schema.parse('+4915123456789'), '+4915123456789');
  equal(E164Schema.parse('+1234567'), '+1234567');
});
