import { equal } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

import { success } from './success.ts';

await test('SuccessSchema', async () => {
  const SuccessSchema = success(string());
  const data = 'Bunny';

  equal(SuccessSchema.kind, 'SuccessSchema');
  equal(SuccessSchema.type, 'success');

  equal(SuccessSchema.parse(data), true);
  equal(await SuccessSchema.parseAsync(data), true);

  equal(SuccessSchema.safeParse(data).success, true);
  equal((await SuccessSchema.safeParseAsync(data)).success, true);
});
