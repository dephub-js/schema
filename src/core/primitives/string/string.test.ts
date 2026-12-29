import { equal } from 'node:assert';
import { test } from 'node:test';

import { string } from './string.ts';

await test('StringSchema', async () => {
  const data = 'hello world';
  const StringSchema = string();

  equal(StringSchema.kind, 'StringSchema');
  equal(StringSchema.type, 'string');

  equal(StringSchema.parse(data), data);
  equal(await StringSchema.parseAsync(data), data);
});

await test('StringSchema constraints', () => {
  const schema = string()
    .min(3)
    .max(10)
    .startsWith('he')
    .endsWith('o')
    .includes('ell');

  equal(schema.parse('hello'), 'hello');
});

await test('StringSchema casing', () => {
  const lower = string().lowercase();
  equal(lower.parse('abc'), 'abc');

  const upper = string().uppercase();
  equal(upper.parse('ABC'), 'ABC');
});

await test('StringSchema transformations', () => {
  const schema = string().trim().toLowerCase();
  equal(schema.parse('  HELLO  '), 'hello');
});

await test('StringSchema length', () => {
  const schema = string().length(5);
  equal(schema.parse('abcde'), 'abcde');

  const nonempty = string().nonempty();
  equal(nonempty.parse(' '), ' ');
});
