import { equal } from 'node:assert';
import { test } from 'node:test';

import { email } from './email.ts';

await test('EmailSchema', async () => {
  const data = 'user@example.com';
  const EmailSchema = email();

  equal(EmailSchema.kind, 'EmailSchema');
  equal(EmailSchema.type, 'string');

  equal(EmailSchema.parse(data), data);
  equal(await EmailSchema.parseAsync(data), data);

  equal(
    EmailSchema.parse('john.doe@sub.domain.org'),
    'john.doe@sub.domain.org',
  );
  equal(EmailSchema.parse('plus+tag@gmail.com'), 'plus+tag@gmail.com');
  equal(
    EmailSchema.parse('underscore_test@internal.net'),
    'underscore_test@internal.net',
  );
  equal(EmailSchema.parse('123@example.com'), '123@example.com');
});
