import { equal } from 'node:assert';
import { test } from 'node:test';

import { base64 } from './base64.ts';

await test('Base64Schema', async () => {
  const data = 'SGVsbG8gV29ybGQ=';
  const Base64Schema = base64();

  equal(Base64Schema.kind, 'Base64Schema');
  equal(Base64Schema.type, 'string');

  equal(Base64Schema.parse(data), data);
  equal(await Base64Schema.parseAsync(data), data);

  equal(Base64Schema.parse(''), '');
  equal(Base64Schema.parse('YQ=='), 'YQ==');
  equal(Base64Schema.parse('YWI='), 'YWI=');
  equal(Base64Schema.parse('YWJj'), 'YWJj');
});
