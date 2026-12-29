import { equal } from 'node:assert';
import { test } from 'node:test';

import { number } from './number.ts';

await test('NumberSchemaCoerced', async () => {
  const data = 42;
  const NumberSchema = number();

  equal(NumberSchema.kind, 'NumberSchemaCoerced');
  equal(NumberSchema.type, 'number');

  equal(NumberSchema.parse(data), data);
  equal(await NumberSchema.parseAsync(data), data);

  equal(NumberSchema.parse('123'), 123);
  equal(NumberSchema.parse('12.34'), 12.34);
  equal(NumberSchema.parse(''), 0);

  equal(NumberSchema.parse(true), 1);
  equal(NumberSchema.parse(false), 0);

  equal(NumberSchema.parse(null), 0);
});
