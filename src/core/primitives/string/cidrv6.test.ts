import { equal } from 'node:assert';
import { test } from 'node:test';

import { cidrv6 } from './cidrv6.ts';

await test('CIDRv6Schema', async () => {
  const data = '2001:db8:0:0:0:0:0:0/32';
  const CIDRv6Schema = cidrv6();

  equal(CIDRv6Schema.kind, 'CIDRv6Schema');
  equal(CIDRv6Schema.type, 'string');

  equal(CIDRv6Schema.parse(data), data);
  equal(await CIDRv6Schema.parseAsync(data), data);

  equal(CIDRv6Schema.parse('::1/128'), '::1/128');
  equal(CIDRv6Schema.parse('::/0'), '::/0');
});
