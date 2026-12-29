import { equal } from 'node:assert';
import { test } from 'node:test';

import { base64url } from './base64url.ts';

await test('Base64URLSchema', async () => {
  const data = 'SGVsbG8_V29ybGQt';
  const Base64URLSchema = base64url();

  equal(Base64URLSchema.kind, 'Base64URLSchema');
  equal(Base64URLSchema.type, 'string');

  equal(Base64URLSchema.parse(data), data);
  equal(await Base64URLSchema.parseAsync(data), data);

  equal(Base64URLSchema.parse(''), '');
  equal(Base64URLSchema.parse('YQ'), 'YQ');
  equal(Base64URLSchema.parse('YWI'), 'YWI');
  equal(Base64URLSchema.parse('PD4_'), 'PD4_');
});
