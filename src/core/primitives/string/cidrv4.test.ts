import { equal } from 'node:assert';
import { test } from 'node:test';

import { cidrv4 } from './cidrv4.ts';

await test('CIDRv4Schema', async () => {
  const data = '192.168.1.0/24';
  const CIDRv4Schema = cidrv4();

  equal(CIDRv4Schema.kind, 'CIDRv4Schema');
  equal(CIDRv4Schema.type, 'string');

  equal(CIDRv4Schema.parse(data), data);
  equal(await CIDRv4Schema.parseAsync(data), data);

  equal(CIDRv4Schema.parse('0.0.0.0/0'), '0.0.0.0/0');
  equal(CIDRv4Schema.parse('10.0.0.1/32'), '10.0.0.1/32');
  equal(CIDRv4Schema.parse('255.255.255.255/32'), '255.255.255.255/32');
});
