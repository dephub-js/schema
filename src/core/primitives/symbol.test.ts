import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { symbol } from './symbol.ts';

await test('SymbolSchema', async () => {
  const data = Symbol('test');
  const SymbolSchema = symbol();

  equal(SymbolSchema.kind, 'SymbolSchema');

  equal(SymbolSchema.parse(data), data);
  equal(SymbolSchema.parse(Symbol.for('registry')), Symbol.for('registry'));
  equal(await SymbolSchema.parseAsync(data), data);

  throws(() => SymbolSchema.parse('symbol'));
  throws(() => SymbolSchema.parse(123));
  throws(() => SymbolSchema.parse(null));
  throws(() => SymbolSchema.parse({}));
  throws(() => SymbolSchema.parse(undefined));
});
