import { equal } from 'node:assert';
import { test } from 'node:test';

import { cuid } from './cuid.ts';

await test('CUIDSchema', async () => {
  const data = 'cjld2cyuq0000t3t8yx3lz66f';
  const CUIDSchema = cuid();

  equal(CUIDSchema.kind, 'CUIDSchema');
  equal(CUIDSchema.type, 'string');

  equal(CUIDSchema.parse(data), data);
  equal(await CUIDSchema.parseAsync(data), data);

  equal(
    CUIDSchema.parse('ch72gsb320000udocl363eofy'),
    'ch72gsb320000udocl363eofy',
  );
  equal(
    CUIDSchema.parse('Cjld2cyuq0000t3t8yx3lz66f'),
    'Cjld2cyuq0000t3t8yx3lz66f',
  );
  equal(
    CUIDSchema.parse('ck0pql3lh000001me88476nd6'),
    'ck0pql3lh000001me88476nd6',
  );
});
