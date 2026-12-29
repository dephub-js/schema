import { equal } from 'node:assert';
import { test } from 'node:test';

import { emoji } from './emoji.ts';

await test('EmojiSchema', async () => {
  const data = '🚀';
  const EmojiSchema = emoji();

  equal(EmojiSchema.kind, 'EmojiSchema');
  equal(EmojiSchema.type, 'string');

  equal(EmojiSchema.parse(data), data);
  equal(await EmojiSchema.parseAsync(data), data);

  equal(EmojiSchema.parse('👻'), '👻');
  equal(EmojiSchema.parse('✨🔥'), '✨🔥');
  equal(EmojiSchema.parse('👨‍💻'), '👨‍💻');
  equal(EmojiSchema.parse('🇺🇳'), '🇺🇳');
});
