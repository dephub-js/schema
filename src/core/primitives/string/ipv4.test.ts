import { equal } from 'node:assert';
import { test } from 'node:test';

import { ipv4 } from './ipv4.ts';

await test('IPv4Schema', async () => {
  const data = '192.168.1.1';
  const IPv4Schema = ipv4();

  equal(IPv4Schema.kind, 'IPv4Schema');
  equal(IPv4Schema.type, 'string');

  equal(IPv4Schema.parse(data), data);
  equal(await IPv4Schema.parseAsync(data), data);

  equal(IPv4Schema.parse('0.0.0.0'), '0.0.0.0');
  equal(IPv4Schema.parse('127.0.0.1'), '127.0.0.1');
  equal(IPv4Schema.parse('255.255.255.255'), '255.255.255.255');
  equal(IPv4Schema.parse('10.0.0.254'), '10.0.0.254');
});
