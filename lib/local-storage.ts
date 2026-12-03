import { createReadStream } from 'node:fs'
import { mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { Readable } from 'node:stream'

export function storageRootDir() {
  return path.resolve(process.env.STORAGE_DIR || path.join(process.cwd(), 'storage'))
}

export function mediaStorageDir() {
  return path.join(storageRootDir(), 'media')
}

export function attachmentsStorageDir() {
  return path.join(storageRootDir(), 'attachments')
}

export function resolveAttachmentFile(pathname: string): string {
  const root = attachmentsStorageDir()
  const resolved = path.resolve(root, pathname)
  if (!resolved.startsWith(`${root}${path.sep}`)) {
    throw new Error('Invalid attachment path')
  }
  return resolved
}

export async function writeLocalAttachment(pathname: string, data: Uint8Array): Promise<string> {
  const target = resolveAttachmentFile(pathname)
  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, data, { flag: 'wx' })
  return target
}

export async function statLocalAttachment(pathname: string): Promise<{ size: number } | null> {
  try {
    const info = await stat(resolveAttachmentFile(pathname))
    return info.isFile() ? { size: info.size } : null
  } catch {
    return null
  }
}

export async function readLocalAttachmentStream(pathname: string): Promise<ReadableStream<Uint8Array> | null> {
  const info = await statLocalAttachment(pathname)
  if (!info) return null
  return Readable.toWeb(createReadStream(resolveAttachmentFile(pathname))) as ReadableStream<Uint8Array>
}
