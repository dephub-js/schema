import { equal } from 'node:assert';
import { test } from 'node:test';

import { jwt } from './jwt.ts';

await test('JWTSchema', async () => {
  const data =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
  const JWTSchema = jwt();

  equal(JWTSchema.kind, 'JWTSchema');
  equal(JWTSchema.type, 'string');

  equal(JWTSchema.parse(data), data);
  equal(await JWTSchema.parseAsync(data), data);

  const hs256Token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.t-9_vW_09';
  const schema = jwt('HS256');
  equal(schema.parse(hs256Token), hs256Token);

  equal(JWTSchema.clone().clone().safeParse('').error?.issues.length, 1);
});
