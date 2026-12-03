import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { get, list } from '@vercel/blob'
import { attachmentsStorageDir, mediaStorageDir } from '../lib/local-storage'

async function migrate() {
  const token = process.env.OLD_BLOB_READ_WRITE_TOKEN || process.env.BLOB_READ_WRITE_TOKEN
  if (!token) {
    throw new Error('Set OLD_BLOB_READ_WRITE_TOKEN to migrate files from Vercel Blob.')
  }

  let cursor: string | undefined
  let downloaded = 0
  let skipped = 0

  do {
    const page = await list({ token, cursor, limit: 1000 })
    for (const blob of page.blobs) {
      let target: string | null = null
      if (blob.pathname.startsWith('cms/media/')) {
        const filename = blob.pathname.slice('cms/media/'.length)
        if (filename && !filename.includes('/') && !filename.includes('..')) {
          target = path.join(mediaStorageDir(), filename)
        }
      } else if (blob.pathname.startsWith('client-feedback/')) {
        const root = attachmentsStorageDir()
        const resolved = path.resolve(root, blob.pathname)
        if (resolved.startsWith(`${root}${path.sep}`)) {
          target = resolved
        }
      }

      if (!target) {
        skipped++
        continue
      }

      const result = await get(blob.pathname, { access: 'private', token })
      if (!result || result.statusCode !== 200 || !result.stream) {
        console.warn(`Skipped unreadable blob: ${blob.pathname}`)
        skipped++
        continue
      }

      const chunks: Uint8Array[] = []
      const reader = result.stream.getReader()
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        if (value) chunks.push(value)
      }
      await mkdir(path.dirname(target), { recursive: true })
      await writeFile(target, Buffer.concat(chunks))
      downloaded++
      console.info(`Migrated ${blob.pathname} -> ${target}`)
    }
    cursor = page.hasMore ? page.cursor : undefined
  } while (cursor)

  console.info(`Migration complete: ${downloaded} files migrated, ${skipped} skipped.`)
}

migrate().catch((error) => {
  console.error(error)
  process.exit(1)
})
