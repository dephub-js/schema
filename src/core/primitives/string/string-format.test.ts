import { equal } from 'node:assert';
import { test } from 'node:test';

import { stringFormat } from './string-format.ts';

await test('StringFormatSchema', async () => {
  const data = '😂';
  const regex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
  const StringFormatSchema = stringFormat('emoji', new RegExp(regex, 'u'));

  equal(StringFormatSchema.kind, 'StringSchema');
  equal(StringFormatSchema.type, 'string');

  equal(StringFormatSchema.parse(data), data);
  equal(await StringFormatSchema.parseAsync(data), data);

  equal(
    StringFormatSchema.clone().clone().safeParse('').error?.issues.length,
    1,
  );
});
