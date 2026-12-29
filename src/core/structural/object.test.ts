import { deepEqual, equal, throws } from 'node:assert';
import test from 'node:test';

import { number } from '#/core/primitives/number/number.ts';
import { string } from '#/core/primitives/string/string.ts';

import { object } from './object.ts';

await test('ObjectSchema', async () => {
  const shape = {
    age: number(),
    name: string(),
  };
  const UserSchema = object(shape);

  equal(UserSchema.kind, 'ObjectSchema');
  equal(UserSchema.type, 'object');

  // 1. Basic validation
  const validData = { age: 30, name: 'Alice' };
  deepEqual(UserSchema.parse(validData), validData);
  deepEqual(await UserSchema.parseAsync(validData), validData);

  // 2. Throws on missing required keys
  throws(() => UserSchema.parse({ name: 'Alice' }));

  // 3. Throws on invalid property types
  throws(() => UserSchema.parse({ age: '30', name: 'Alice' }));

  // 4. Strip mode (default) - removes unknown keys
  const dataWithExtra = { age: 25, extra: 'discard me', name: 'Bob' };
  const stripped = UserSchema.parse(dataWithExtra);
  equal('extra' in stripped, false);
  equal(stripped.name, 'Bob');

  // 5. Strict mode - throws on unknown keys
  const StrictSchema = UserSchema.strict();
  throws(() => StrictSchema.parse(dataWithExtra));

  // 6. Loose mode / Catchall
  const LooseSchema = UserSchema.loose();
  const loosed = LooseSchema.parse(dataWithExtra) as typeof dataWithExtra;

  equal(loosed.extra, 'discard me');

  const CatchallSchema = UserSchema.catchall(string());
  equal(
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    CatchallSchema.parse({ ...validData, note: 'hello' }).note,
    'hello',
  );
  throws(() => CatchallSchema.parse({ ...validData, note: 123 }));

  // 7. Pick and Omit
  const PickedSchema = UserSchema.pick({ name: true });
  deepEqual(PickedSchema.parse({ name: 'Charlie' }), { name: 'Charlie' });
  throws(() => PickedSchema.parse({ age: 20 }));

  const OmittedSchema = UserSchema.omit({ age: true });
  deepEqual(OmittedSchema.parse({ name: 'Dave' }), { name: 'Dave' });

  // 8. Partial
  const PartialSchema = UserSchema.partial();

  deepEqual(PartialSchema.parse({ name: 'Eve' }), {
    age: undefined,
    name: 'Eve',
  });
  deepEqual(PartialSchema.parse({}), { age: undefined, name: undefined });

  // 9. Extend
  const ExtendedSchema = UserSchema.extend({
    email: string(),
  });
  const extendedData = { age: 40, email: 'f@test.com', name: 'Frank' };
  deepEqual(ExtendedSchema.parse(extendedData), extendedData);

  // 10. Keyof
  const keys = UserSchema.keyof();
  equal(keys.parse('name'), 'name');
  equal(keys.parse('age'), 'age');
  throws(() => keys.parse('email'));

  // 11. Non-object types should throw
  throws(() => UserSchema.parse(null));
  throws(() => UserSchema.parse([]));
  throws(() => UserSchema.parse('string'));
});
