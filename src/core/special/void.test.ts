import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { void as void_ } from './void.ts';

await test('VoidSchema', async () => {
  const data = undefined;
  const VoidSchema = void_();

  equal(VoidSchema.kind, 'VoidSchema');
  equal(VoidSchema.type, 'void');

  equal(VoidSchema.parse(data), undefined);
  equal(await VoidSchema.parseAsync(data), undefined);

  throws(() => VoidSchema.parse(null));
  throws(() => VoidSchema.parse(0));
  throws(() => VoidSchema.parse(''));
  throws(() => VoidSchema.parse(false));
  throws(() => VoidSchema.parse({}));
});
