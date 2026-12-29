import { equal } from 'node:assert';
import { test } from 'node:test';

import { SCHEMA_PATTERN } from '#internal/utils/symbols.ts';

import { literal } from './literal.ts';

await test('LiteralSchema (String)', async () => {
  const data = 'hello';
  const LiteralSchema = literal('hello');

  equal(LiteralSchema.kind, 'LiteralSchema');
  equal(LiteralSchema.type, 'literal');

  equal(LiteralSchema.parse(data), data);
  equal(await LiteralSchema.parseAsync(data), data);

  const pattern = LiteralSchema[SCHEMA_PATTERN]();
  equal(pattern.source, '^(hello)$');
});

await test('LiteralSchema (Number)', () => {
  const schema = literal(42);
  equal(schema.parse(42), 42);
});

await test('LiteralSchema (Boolean)', () => {
  const schema = literal(true);
  equal(schema.parse(true), true);
});

await test('LiteralSchema (Null/Undefined)', () => {
  const nullSchema = literal(null);
  equal(nullSchema.parse(null), null);

  const undefinedSchema = literal(undefined);
  equal(undefinedSchema.parse(undefined), undefined);
});
