import { equal } from 'node:assert';
import { test } from 'node:test';

import { httpUrl, url } from './url.ts';

await test('URLSchema', async () => {
  const data = 'https://example.com/path?query=1';
  const URLSchema = url();

  equal(URLSchema.kind, 'URLSchema');
  equal(URLSchema.type, 'string');

  equal(URLSchema.parse(data), data);
  equal(await URLSchema.parseAsync(data), data);
  equal(URLSchema.clone().clone().safeParse('').error?.issues.length, 1);
});

await test('URLSchema normalization', () => {
  const schema = httpUrl(true);
  const input = '  https://EXAMPLE.com/path  ';
  const expected = 'https://example.com/path';

  equal(schema.parse(input), expected);
});

await test('URLSchema constraints', () => {
  const hostSchema = url({ hostname: /google\.com$/ });
  equal(hostSchema.parse('https://www.google.com'), 'https://www.google.com');

  const protocolSchema = url({ protocol: /^ftp$/ });
  equal(
    protocolSchema.parse('ftp://files.example.com'),
    'ftp://files.example.com',
  );
});
