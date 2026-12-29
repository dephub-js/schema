import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { undefined as undefined_ } from './undefined.ts';

await test('UndefinedSchema', async () => {
  const data = undefined;
  const UndefinedSchema = undefined_();

  equal(UndefinedSchema.kind, 'UndefinedSchema');
  equal(UndefinedSchema.parse(data), data);
  equal(await UndefinedSchema.parseAsync(data), data);

  throws(() => UndefinedSchema.parse(null));
  throws(() => UndefinedSchema.parse(false));
  throws(() => UndefinedSchema.parse(0));
  throws(() => UndefinedSchema.parse('undefined'));
  throws(() => UndefinedSchema.parse({}));
});
