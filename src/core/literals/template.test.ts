import { equal } from 'node:assert';
import { test } from 'node:test';

import { number } from '#/core/primitives/number/number.ts';
import { string } from '#/core/primitives/string/string.ts';
import { SCHEMA_PATTERN } from '#internal/utils/symbols.ts';

import { templateLiteral } from './template.ts';

await test('TemplateLiteralSchema (Static)', async () => {
  const data = 'user-123';
  const schema = templateLiteral(['user-', '123']);

  equal(schema.kind, 'TemplateLiteralSchema');
  equal(schema.type, 'template_literal');

  equal(schema.parse(data), data);
  equal(await schema.parseAsync(data), data);
});

await test('TemplateLiteralSchema (Composition)', () => {
  const schema = templateLiteral(['ID:', number()]);

  equal(schema.parse('ID:42'), 'ID:42');
  equal(schema.parse('ID:-10.5'), 'ID:-10.5');
});

await test('TemplateLiteralSchema (Complex)', () => {
  const versionSchema = templateLiteral(['v', number(), '.', number()]);

  equal(versionSchema.parse('v1.0'), 'v1.0');
  equal(versionSchema.parse('v12.345'), 'v12.345');
});

await test('TemplateLiteralSchema Regex Generation', () => {
  const schema = templateLiteral(['prefix_', string().min(2), '_suffix']);
  const pattern = schema[SCHEMA_PATTERN]();

  equal(pattern instanceof RegExp, true);
  equal(pattern.test('prefix_ab_suffix'), true);
  equal(pattern.test('prefix_a_suffix'), false);
});
