import { createHash } from "node:crypto"
import { promises as fs } from "node:fs"
import path from "node:path"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const DEFAULT_TTL_HOURS = Number(process.env.THUMBNAIL_TTL_HOURS || 24)
const CACHE_DIR = path.join(process.cwd(), ".cache", "thumbnails")

function getCachePath(href: string): string {
  const hash = createHash("sha256").update(href).digest("hex").slice(0, 24)
  return path.join(CACHE_DIR, `${hash}.jpg`)
}

async function fetchWithTimeout(url: string, timeoutMs = 10000): Promise<Response | null> {
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; NaserSolutionsPreviewBot/2.0)" },
      signal: controller.signal,
      cache: "no-store",
    })
    clearTimeout(id)
    return res
  } catch {
    clearTimeout(id)
    return null
  }
}

async function fetchFreshScreenshot(targetUrl: URL, refreshBucket: number): Promise<{ buffer: Buffer; contentType: string } | null> {
  const encoded = encodeURIComponent(targetUrl.href)
  const directImageServices = [
    `https://image.thum.io/get/width/1280/crop/720/noanimate/maxAge/24/${targetUrl.href}`,
    `https://s0.wordpress.com/mshots/v1/${encoded}?w=1280&h=720&v=${refreshBucket}`,
  ]

  for (const serviceUrl of directImageServices) {
    const res = await fetchWithTimeout(serviceUrl, 12000)
    if (!res || !res.ok) continue
    const contentType = res.headers.get("content-type") ?? ""
    if (contentType.includes("text/html")) continue

    const arr = await res.arrayBuffer()
    if (arr.byteLength < 12000) continue

    return {
      buffer: Buffer.from(arr),
      contentType: contentType.startsWith("image/") ? contentType : "image/jpeg",
    }
  }

  try {
    const microlinkUrl = `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&viewport.width=1280&viewport.height=720`
    const res = await fetchWithTimeout(microlinkUrl, 12000)
    if (res && res.ok) {
      const data = await res.json()
      const imgUrl: string | undefined = data?.data?.screenshot?.url
      if (imgUrl) {
        const imgRes = await fetchWithTimeout(imgUrl, 12000)
        if (imgRes && imgRes.ok) {
          const arr = await imgRes.arrayBuffer()
          if (arr.byteLength >= 12000) {
            return {
              buffer: Buffer.from(arr),
              contentType: imgRes.headers.get("content-type") || "image/jpeg",
            }
          }
        }
      }
    }
  } catch {
    // fallback handled by caller
  }

  return null
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const url = searchParams.get("url")
  const forceRefresh = searchParams.get("refresh") === "1"

  if (!url) {
    return new Response(JSON.stringify({ error: "URL parameter is required" }), { status: 400 })
  }

  let targetUrl: URL
  try {
    targetUrl = new URL(url)
    if (!["http:", "https:"].includes(targetUrl.protocol)) {
      return new Response(JSON.stringify({ error: "Only http/https URLs are allowed" }), { status: 400 })
    }
  } catch {
    return new Response(JSON.stringify({ error: "Invalid URL" }), { status: 400 })
  }

  const ttlMs = Math.max(1, DEFAULT_TTL_HOURS) * 60 * 60 * 1000
  const cachePath = getCachePath(targetUrl.href)
  const refreshBucket = Math.floor(Date.now() / ttlMs)

  let cachedBuffer: Buffer | null = null
  let cacheAgeMs = Infinity

  try {
    const stat = await fs.stat(cachePath)
    cacheAgeMs = Date.now() - stat.mtimeMs
    cachedBuffer = await fs.readFile(cachePath)
  } catch {
    // not cached yet
  }

  // Serve fresh disk cache immediately (< 5ms)
  if (!forceRefresh && cachedBuffer && cacheAgeMs < ttlMs) {
    return new Response(new Uint8Array(cachedBuffer), {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": `public, max-age=3600, stale-while-revalidate=${Math.floor(ttlMs / 1000)}`,
        "X-Thumbnail-Cache": "HIT",
        "X-Thumbnail-Age-Seconds": String(Math.floor(cacheAgeMs / 1000)),
      },
    })
  }

  const fresh = await fetchFreshScreenshot(targetUrl, refreshBucket)
  if (fresh) {
    try {
      await fs.mkdir(CACHE_DIR, { recursive: true })
      const tmpPath = `${cachePath}.tmp`
      await fs.writeFile(tmpPath, fresh.buffer)
      await fs.rename(tmpPath, cachePath)
    } catch {
      // ignore disk write issues in read-only environments
    }

    return new Response(new Uint8Array(fresh.buffer), {
      headers: {
        "Content-Type": fresh.contentType,
        "Cache-Control": `public, max-age=3600, stale-while-revalidate=${Math.floor(ttlMs / 1000)}`,
        "X-Thumbnail-Cache": "REFRESHED",
      },
    })
  }

  // Graceful stale-if-error fallback if external providers fail temporarily
  if (cachedBuffer) {
    return new Response(new Uint8Array(cachedBuffer), {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=900",
        "X-Thumbnail-Cache": "STALE-FALLBACK",
      },
    })
  }

  return new Response(JSON.stringify({ error: "All thumbnail services failed" }), { status: 503 })
}
