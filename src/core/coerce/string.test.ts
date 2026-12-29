import { equal } from 'node:assert';
import { test } from 'node:test';

import { string } from './string.ts';

await test('StringSchemaCoerced', async () => {
  const data = 'already a string';
  const StringSchema = string();

  equal(StringSchema.kind, 'StringSchemaCoerced');
  equal(StringSchema.type, 'string');

  equal(StringSchema.parse(data), data);
  equal(await StringSchema.parseAsync(data), data);

  equal(StringSchema.parse(123), '123');
  equal(StringSchema.parse(0), '0');
  equal(StringSchema.parse(-1.5), '-1.5');

  equal(StringSchema.parse(true), 'true');
  equal(StringSchema.parse(false), 'false');

  equal(StringSchema.parse([]), '');
  equal(StringSchema.parse({}), '[object Object]');
});
