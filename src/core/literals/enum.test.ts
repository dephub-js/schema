import { equal } from 'node:assert';
import { test } from 'node:test';

import { SCHEMA_PATTERN } from '#internal/utils/symbols.ts';

import { enum as enumSchema } from './enum.ts';

await test('EnumSchema (Array)', async () => {
  const colors = ['red', 'blue', 'green'] as const;
  const ColorSchema = enumSchema(colors);

  equal(ColorSchema.kind, 'EnumSchema');
  equal(ColorSchema.type, 'enum');

  equal(ColorSchema.parse('red'), 'red');
  equal(await ColorSchema.parseAsync('blue'), 'blue');

  const pattern = ColorSchema[SCHEMA_PATTERN]();
  equal(pattern.source, '^(red|blue|green)$');
});

// SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript parameter property is not supported in strip-only mode
// await test('EnumSchema (Object)', () => {
//   enum Direction {
//     Down = 'DOWN',
//     Up = 'UP',
//   }
//   const DirectionSchema = enumSchema(Direction);

//   equal(DirectionSchema.parse('UP'), Direction.Up);
//   equal(DirectionSchema.parse('DOWN'), Direction.Down);
// });

await test('EnumSchema (Numeric)', () => {
  const numericEnum = {
    Active: 1,
    Inactive: 0,
  } as const;
  const StatusSchema = enumSchema(numericEnum);

  equal(StatusSchema.parse(1), 1);
  equal(StatusSchema.parse(0), 0);
});
