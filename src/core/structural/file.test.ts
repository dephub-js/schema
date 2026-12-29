import { equal, throws } from 'node:assert';
import { test } from 'node:test';

import { file } from './file.ts';

await test('FileSchema', async () => {
  const mockFile = new File(['content'], 'test.txt', { type: 'text/plain' });
  const FileSchema = file();

  equal(FileSchema.kind, 'FileSchema');
  equal(FileSchema.type, 'file');

  equal(FileSchema.parse(mockFile), mockFile);
  equal(await FileSchema.parseAsync(mockFile), mockFile);

  throws(() => FileSchema.parse(new Blob(['content']))); // Blob is not a File
  throws(() => FileSchema.parse('not a file'));
  throws(() => FileSchema.parse({ name: 'fake-file.txt' }));
  throws(() => FileSchema.parse(null));
  throws(() => FileSchema.parse(undefined));
});
