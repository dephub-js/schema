import { deepEqual, equal, throws } from 'node:assert';
import test from 'node:test';

import { json } from './json.ts';

await test('JSONSchema', async () => {
  const JSONSchema = json();

  // 1. Validate Primitives
  equal(JSONSchema.parse('hello'), 'hello');
  equal(JSONSchema.parse(123), 123);
  equal(JSONSchema.parse(true), true);
  equal(JSONSchema.parse(null), null);

  // 2. Validate Arrays (including nested)
  const validArray = [1, 'string', [true, null]];
  deepEqual(JSONSchema.parse(validArray), validArray);

  // 3. Validate Objects (Record)
  const validObject = {
    key: 'value',
    nested: {
      bool: false,
      num: 1,
    },
  };
  deepEqual(JSONSchema.parse(validObject), validObject);

  // 4. Validate Complex Nested Structure
  const complex = {
    a: [1, 2, { b: 'c' }],
    d: null,
    e: {
      f: [true],
    },
  };
  deepEqual(JSONSchema.parse(complex), complex);
  deepEqual(await JSONSchema.parseAsync(complex), complex);

  // 5. Should throw on Non-JSON values
  throws(() => JSONSchema.parse(undefined));
  throws(() => JSONSchema.parse(Symbol('foo')));
  throws(() => JSONSchema.parse(() => {}));
  throws(() => JSONSchema.parse({ oops: undefined }));
  throws(() => JSONSchema.parse([Symbol('bar')]));
});
