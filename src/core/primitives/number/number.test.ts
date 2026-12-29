import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { number } from './number.ts';

await test('NumberSchema', async () => {
  const NumberSchema = number();

  equal(NumberSchema.kind, 'NumberSchema');
  equal(NumberSchema.type, 'number');

  equal(NumberSchema.parse(0), 0);
  equal(NumberSchema.parse(123), 123);
  equal(NumberSchema.parse(-123), -123);
  equal(NumberSchema.parse(3.14), 3.14);
  equal(NumberSchema.parse(-3.14), -3.14);

  equal(await NumberSchema.parseAsync(0), 0);
  equal(await NumberSchema.parseAsync(123), 123);
  equal(await NumberSchema.parseAsync(-123), -123);
  equal(await NumberSchema.parseAsync(3.14), 3.14);
  equal(await NumberSchema.parseAsync(-3.14), -3.14);

  throws(() => NumberSchema.parse('123'));
  throws(() => NumberSchema.parse(NaN));
  throws(() => NumberSchema.parse(Infinity));
});
