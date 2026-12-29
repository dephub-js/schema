import { equal } from 'node:assert';
import { test } from 'node:test';

import { ksuid } from './ksuid.ts';

await test('KSUIDchema', async () => {
  const data = '1sr7q96y9lXm9F4wX9W9F4wX9W9';
  const KSUIDchema = ksuid();

  equal(KSUIDchema.kind, 'KSUIDchema');
  equal(KSUIDchema.type, 'string');

  equal(KSUIDchema.parse(data), data);
  equal(await KSUIDchema.parseAsync(data), data);

  equal(
    KSUIDchema.parse('0ujtsYcgvST9y9UMGUu65G78F9Y'),
    '0ujtsYcgvST9y9UMGUu65G78F9Y',
  );
  equal(
    KSUIDchema.parse('aB1cD2eF3gH4iJ5kL6mN7oP8qR9'),
    'aB1cD2eF3gH4iJ5kL6mN7oP8qR9',
  );
});
