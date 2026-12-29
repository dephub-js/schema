import { equal, rejects, throws } from 'node:assert';
import { test } from 'node:test';

import { string } from '#/core/primitives/string/string.ts';

await test('schema', async () => {
  const base = string();

  // 1. Basic parse
  equal(base.parse('hello'), 'hello');

  // 2. safeParse success
  const ok = base.safeParse('world');
  equal(ok.success, true);

  // 3. safeParse failure
  const fail = base.safeParse(123);
  equal(fail.success, false);

  // 4. Async parse
  equal(await base.parseAsync('async'), 'async');

  await rejects(() => base.parseAsync(123));

  // 5. check
  const Checked = string().check(({ data, issues }) => {
    if (data.length < 3) {
      issues.push({ message: 'too short' });
    }
  });

  equal(Checked.parse('abcd'), 'abcd');
  throws(() => Checked.parse('a'));

  // 6. refine
  const Refined = string().refine((s) => s.length > 2);

  equal(Refined.parse('abcd'), 'abcd');
  throws(() => Refined.parse('a'));

  // 7. overwrite
  const Over = string().overwrite((s) => s.trim());

  equal(Over.parse('  hi  '), 'hi');

  // 8. transform
  const Trans = string().transform((s) => s.length);

  equal(Trans.parse('abcd'), 4);

  // 9. default
  const Def = string().default('fallback');
  equal(Def.parse(undefined), 'fallback');

  // 10. optional
  const Opt = string().optional();
  equal(Opt.parse(undefined), undefined);

  // 11. nullable
  const Null = string().nullable();
  equal(Null.parse(null), null);

  // 12. nonoptional
  const NonOpt = string().optional().nonoptional();
  throws(() => NonOpt.parse(undefined));

  // 13. readonly
  const Read = string().readonly();
  const r = Read.parse('x');
  equal(Object.isFrozen(r), true);

  // 14. catch
  const Catch = string().catch('fallback');
  equal(Catch.parse(123), 'fallback');

  // 15. pipe
  const Pipe = string()
    .transform((s) => s.trim())
    .pipe(string().transform((s) => s.toUpperCase()));

  equal(Pipe.parse('  hi  '), 'HI');

  // 16. clone
  const cloned = base.clone();
  equal(cloned.parse('ok'), 'ok');

  // 17. or (union)
  const Or = string().or(string());
  equal(Or.parse('a'), 'a');

  // 18. and (intersection)
  const And = string().and(string());
  equal(And.parse('a'), 'a');
});
