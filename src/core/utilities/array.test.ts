import { deepEqual, equal, rejects, throws } from 'node:assert';
import test from 'node:test';

import { number } from '#/core/primitives/number/number.ts';
import { string } from '#/core/primitives/string/string.ts';
import { object } from '#/core/structural/object.ts';
import { SchemaError } from '#/core/utilities/error.ts';

import { array } from './schema.ts';

await test('array', async () => {
  const StringArray = array(string());

  // 1. Basic validation
  // Validates a standard array of strings
  const basicData = ['a', 'b', 'c'];
  deepEqual(StringArray.parse(basicData), basicData);
  equal(StringArray.kind, 'ArraySchema');

  // 2. Validates element types
  // Should throw when an element fails the inner schema validation
  throws(() => StringArray.parse(['a', 123, 'b']));

  // 3. Handles non-array inputs
  // Should throw when the root data is not an array
  throws(() => StringArray.parse('not an array'));

  // 4. Asynchronous parsing
  // Ensures SCHEMA_PARSE_ASYNC works with Promise.all as implemented
  const asyncData = ['hello', 'world'];
  const asyncResult = await StringArray.parseAsync(asyncData);
  deepEqual(asyncResult, asyncData);

  await rejects(async () => await StringArray.parseAsync(['hello', 123]));

  // 5. Nested arrays
  // Verifies recursion works correctly
  const Matrix = array(array(number()));
  const matrixData = [
    [1, 2],
    [3, 4],
  ];
  deepEqual(Matrix.parse(matrixData), matrixData);

  throws(() => Matrix.parse([[1], ['invalid']]));

  // 6. Path indexing and error collection
  // Verifies #handleResults correctly prefixes issues with the element index
  const UserSchema = object({ name: string() });
  const UserList = array(UserSchema);

  try {
    UserList.parse([{ name: 'Alice' }, { name: 123 }]);
  } catch (e) {
    // The error for '123' should be at index 1
    if (e instanceof SchemaError) {
      const issue = e.issues[0];
      equal(issue.path[0], 1);
      equal(issue.path[1], 'name');
    }
  }

  // 7. Empty arrays
  // Should handle empty inputs without issues
  deepEqual(StringArray.parse([]), []);

  // 8. Integration with transformations
  // Ensures the array collects the "output" of the element schemas
  const TrimmedString = string().transform((s) => s.trim());
  const TrimmedArray = array(TrimmedString);
  deepEqual(TrimmedArray.parse(['  a  ', 'b  ']), ['a', 'b']);
});
