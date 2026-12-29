import { equal } from 'node:assert';
import { test } from 'node:test';

import { ulid } from './ulid.ts';

await test('ULIDSchema', async () => {
  const data = '01ARZ3NDEKTSV4RRFFQ6KHNQEY';
  const ULIDSchema = ulid();

  equal(ULIDSchema.kind, 'ULIDSchema');
  equal(ULIDSchema.type, 'string');

  equal(ULIDSchema.parse(data), data);
  equal(await ULIDSchema.parseAsync(data), data);

  equal(
    ULIDSchema.parse('01G7J1EM7P6X1S278M0ER6Y6N2'),
    '01G7J1EM7P6X1S278M0ER6Y6N2',
  );
  equal(
    ULIDSchema.parse('7fffffffffffffffffffffffff'),
    '7fffffffffffffffffffffffff',
  );
  equal(
    ULIDSchema.parse('00000000000000000000000000'),
    '00000000000000000000000000',
  );
});
