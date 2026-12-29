/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-extraneous-class */
import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { instanceof as instanceof_ } from './instance.ts';

await test('InstanceofSchema', () => {
  class User {
    // SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript parameter property is not supported in strip-only mode
    // constructor(public name: string) {}
    // @ts-expect-error
    constructor(_name) {}
  }

  class Admin extends User {}
  class NotAUser {}

  const UserSchema = instanceof_(User);

  equal(UserSchema.kind, 'CustomSchema');

  // 1. Validates direct instances
  const bob = new User('Bob');
  equal(UserSchema.parse(bob), bob);

  // 2. Validates inherited instances (subclasses)
  const alice = new Admin('Alice');
  equal(UserSchema.parse(alice), alice);

  // 3. Should throw on unrelated classes
  throws(() => UserSchema.parse(new NotAUser()));

  // 4. Should throw on primitives/objects that aren't instances
  throws(() => UserSchema.parse({ name: 'Bob' }));
  throws(() => UserSchema.parse(null));
  throws(() => UserSchema.parse(undefined));

  // 5. Validation with custom message
  const CustomMsgSchema = instanceof_(User, 'Must be a User instance');
  const result = CustomMsgSchema.parse(bob);
  equal(result, bob);

  throws(() => CustomMsgSchema.parse({}));

  // 6. Test with built-in classes
  const DateSchema = instanceof_(Date);
  const now = new Date();
  equal(DateSchema.parse(now), now);
  throws(() => DateSchema.parse('2024-01-01'));
});
