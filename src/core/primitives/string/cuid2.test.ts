import { equal } from 'node:assert';
import { test } from 'node:test';

import { cuid2 } from './cuid2.ts';

await test('CUID2Schema', async () => {
  const data = 'tz4a98xxat96iws9zmbrgj3a';
  const CUID2Schema = cuid2();

  equal(CUID2Schema.kind, 'CUID2Schema');
  equal(CUID2Schema.type, 'string');

  equal(CUID2Schema.parse(data), data);
  equal(await CUID2Schema.parseAsync(data), data);

  equal(CUID2Schema.parse('a1b2c3d4'), 'a1b2c3d4');
  equal(CUID2Schema.parse('7n9s0v9as87d'), '7n9s0v9as87d');
  equal(
    CUID2Schema.parse('p998asdf88asdf88asdf88as'),
    'p998asdf88asdf88asdf88as',
  );
});
