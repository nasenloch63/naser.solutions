import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import {
  attachmentsStorageDir,
  mediaStorageDir,
  readLocalAttachmentStream,
  resolveAttachmentFile,
  statLocalAttachment,
  writeLocalAttachment,
} from '../lib/local-storage'

test('local storage stores, stats, streams private attachments and blocks path traversal', async () => {
  const previous = process.env.STORAGE_DIR
  const tempRoot = await mkdtemp(path.join(os.tmpdir(), 'naser-storage-'))
  process.env.STORAGE_DIR = tempRoot
  try {
    assert.equal(mediaStorageDir(), path.join(tempRoot, 'media'))
    assert.equal(attachmentsStorageDir(), path.join(tempRoot, 'attachments'))

    assert.throws(() => resolveAttachmentFile('../media/secret.png'))
    assert.throws(() => resolveAttachmentFile('/etc/passwd'))

    const pathname = 'client-feedback/12/550e8400-e29b-41d4-a716-446655440000/design.png'
    const payload = new TextEncoder().encode('hello-vps-storage')
    await writeLocalAttachment(pathname, payload)

    // Disallow overwriting an existing attachment path.
    await assert.rejects(() => writeLocalAttachment(pathname, payload))

    const info = await statLocalAttachment(pathname)
    assert.deepEqual(info, { size: payload.byteLength })
    assert.equal(await statLocalAttachment('client-feedback/12/missing.png'), null)

    const stream = await readLocalAttachmentStream(pathname)
    assert.ok(stream)
    const text = await new Response(stream).text()
    assert.equal(text, 'hello-vps-storage')
  } finally {
    if (previous === undefined) delete process.env.STORAGE_DIR
    else process.env.STORAGE_DIR = previous
    await rm(tempRoot, { recursive: true, force: true })
  }
})
