import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { number } from '#/core/primitives/number/number.ts';
import { string } from '#/core/primitives/string/string.ts';

import { lazy } from './lazy.ts';

await test('LazySchema', async () => {
  const LazyString = lazy(() => string());

  equal(LazyString.kind, 'LazySchema');
  equal(LazyString.type, 'lazy');

  equal(LazyString.parse('hello'), 'hello');
  throws(() => LazyString.parse(123));

  const NodeSchema = lazy(() => string());

  const validData = 'Bunny';
  equal(NodeSchema.parse(validData), validData);

  const LazyNumber = lazy(() => number());
  equal(await LazyNumber.parseAsync(42), 42);
});
