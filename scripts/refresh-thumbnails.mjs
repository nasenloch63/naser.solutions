#!/usr/bin/env node
/**
 * Auto-refresh all live & demo website preview thumbnails in public/projects/*.jpg
 *
 * Strategy:
 *   1. Uses local Chromium / Google Chrome (via Playwright or headless CLI) when available
 *      for crisp 1280x720 screenshots without third-party rate limits.
 *   2. Automatically falls back to live screenshot APIs (thum.io -> microlink -> mshots)
 *      if no headless browser is installed on the host.
 *   3. Writes atomically (.tmp -> .jpg) and only overwrites if the new image is valid (> 12 KB),
 *      so broken/blank captures never overwrite an existing thumbnail.
 *
 * Usage:
 *   npm run thumbnails:refresh
 *   node scripts/refresh-thumbnails.mjs --only=casa-manolo,verdi-beta
 */

import { execFile } from "node:child_process"
import { promises as fs } from "node:fs"
import path from "node:path"
import { promisify } from "node:util"

const execFileAsync = promisify(execFile)

async function loadSharp() {
  try {
    const mod = await import("sharp")
    return mod.default || mod
  } catch {
    return null
  }
}

async function optimizeToJpg(sharpLib, rawBuffer, outPath) {
  if (sharpLib) {
    const optimized = await sharpLib(rawBuffer)
      .resize(1280, 720, { fit: "cover", position: "top" })
      .jpeg({ quality: 84, mozjpeg: true })
      .toBuffer()
    await fs.writeFile(outPath, optimized)
    return optimized.byteLength
  }

  // Fallback via python3 + Pillow if sharp is not installed locally
  const rawTmp = `${outPath}.raw`
  await fs.writeFile(rawTmp, rawBuffer)
  try {
    await execFileAsync("python3", [
      "-c",
      `from PIL import Image; im=Image.open("${rawTmp}").convert("RGB"); im=im.resize((1280,720), Image.Resampling.LANCZOS); im.save("${outPath}", "JPEG", quality=85, optimize=True)`,
    ])
    const stat = await fs.stat(outPath)
    return stat.size
  } finally {
    await fs.unlink(rawTmp).catch(() => {})
  }
}

export const THUMBNAIL_TARGETS = [
  { slug: "haze-chill-website", url: "https://www.haze-chill.com/" },
  { slug: "haze-chill-karte", url: "https://qr.haze.naser-solutions.de/speisekarte" },
  { slug: "studio-glace", url: "https://www.glace14.com/" },
  { slug: "kassel-united", url: "https://www.kassel-united.de/" },
  { slug: "westfalen-help", url: "https://www.westfalenhelp.de/" },
  { slug: "kvp-helsa", url: "https://kvp-helsa.dovare.de/" },
  { slug: "verdi-beta", url: "https://verdi.naser-solutions.de/" },
  { slug: "casa-manolo", url: "https://casa-manolo.naser-solutions.de/" },
  { slug: "bazar-kassel", url: "https://bazar-kassel.naser-solutions.de/" },
  { slug: "moonrocks-hanau", url: "https://moonrocks-hanau.naser-solutions.de/" },
  { slug: "sino-barbershop", url: "https://sino-barbershop.naser-solutions.de/" },
  { slug: "hijama-kassel", url: "https://hijama-kassel.naser-solutions.de/" },
  { slug: "orchidee", url: "https://orchidee.naser-solutions.de/" },
  { slug: "m47-salon", url: "https://m47-salon.naser-solutions.de/" },
  { slug: "anyas-glambar", url: "https://anyas-glambar.naser-solutions.de/", preferMicrolink: true },
  { slug: "four-twenty-offenbach", url: "https://420-offenbach.naser-solutions.de/", preferMicrolink: true },
  { slug: "hazy-days-offenbach", url: "https://hazy-days.naser-solutions.de/", preferMicrolink: true },
  { slug: "tylers-designerz", url: "https://www.tylers-designers.de/" },
  { slug: "dovare", url: "https://www.dovare.de/" },
  { slug: "nextstep-agency", url: "https://www.nextstepagency.de/" },
]

const PROJECTS_DIR = path.join(process.cwd(), "public", "projects")
const MIN_VALID_BYTES = 22_000

async function isHealthyLiveSite(url) {
  const res = await fetchWithTimeout(url, 10_000)
  if (!res || !res.ok) return false
  const text = (await res.text().catch(() => "")).slice(0, 4000)
  if (/deployment is temporarily paused|DEPLOYMENT_PAUSED|404 Not Found/i.test(text)) {
    return false
  }
  return true
}

async function findChromeBinary() {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean)

  for (const bin of candidates) {
    try {
      await fs.access(bin)
      return bin
    } catch {
      // try next
    }
  }
  return null
}

async function captureWithChromeCli(chromeBin, url, outPngPath) {
  await execFileAsync(
    chromeBin,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      "--window-size=1280,720",
      "--virtual-time-budget=7000",
      `--screenshot=${outPngPath}`,
      url,
    ],
    { timeout: 30_000 }
  )
  return fs.readFile(outPngPath)
}

async function fetchWithTimeout(url, timeoutMs = 15_000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; NaserSolutionsThumbBot/2.0)" },
      signal: controller.signal,
      cache: "no-store",
    })
    clearTimeout(timer)
    return res
  } catch {
    clearTimeout(timer)
    return null
  }
}

async function captureViaMicrolink(encoded) {
  const ml = await fetchWithTimeout(
    `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&viewport.width=1280&viewport.height=720&waitForTimeout=4000`,
    25_000
  )
  if (ml && ml.ok) {
    const json = await ml.json().catch(() => null)
    const imgUrl = json?.data?.screenshot?.url
    if (imgUrl) {
      const imgRes = await fetchWithTimeout(imgUrl, 20_000)
      if (imgRes && imgRes.ok) {
        const buf = Buffer.from(await imgRes.arrayBuffer())
        if (buf.byteLength >= MIN_VALID_BYTES) return buf
      }
    }
  }
  return null
}

async function captureViaApi(url, { preferMicrolink = false } = {}) {
  const encoded = encodeURIComponent(url)
  const bucket = Math.floor(Date.now() / (12 * 3600 * 1000))

  if (preferMicrolink) {
    const mlBuf = await captureViaMicrolink(encoded)
    if (mlBuf) return mlBuf
  }

  const endpoints = [
    `https://image.thum.io/get/width/1280/crop/720/noanimate/maxAge/12/${url}`,
    `https://s0.wordpress.com/mshots/v1/${encoded}?w=1280&h=720&v=${bucket}`,
  ]

  for (const ep of endpoints) {
    const res = await fetchWithTimeout(ep, 18_000)
    if (!res || !res.ok) continue
    const ct = res.headers.get("content-type") || ""
    if (ct.includes("text/html")) continue
    const buf = Buffer.from(await res.arrayBuffer())
    if (buf.byteLength >= MIN_VALID_BYTES) return buf
  }

  if (!preferMicrolink) {
    const mlBuf = await captureViaMicrolink(encoded)
    if (mlBuf) return mlBuf
  }

  return null
}

async function main() {
  const onlyArg = process.argv.find((a) => a.startsWith("--only="))
  const filterSlugs = onlyArg ? new Set(onlyArg.slice("--only=".length).split(",").map((s) => s.trim())) : null
  const targets = filterSlugs ? THUMBNAIL_TARGETS.filter((t) => filterSlugs.has(t.slug)) : THUMBNAIL_TARGETS

  await fs.mkdir(PROJECTS_DIR, { recursive: true })
  const sharpLib = await loadSharp()
  const chromeBin = await findChromeBinary()
  console.log(`[thumbnails] Starting refresh for ${targets.length} sites (engine: ${chromeBin ? `Chrome (${chromeBin})` : "API fallback"})`)

  let updated = 0
  let failed = 0
  const manifestEntries = {}

  for (const target of targets) {
    const finalPath = path.join(PROJECTS_DIR, `${target.slug}.jpg`)
    const tmpPng = path.join(PROJECTS_DIR, `.${target.slug}.tmp.png`)
    const tmpJpg = path.join(PROJECTS_DIR, `.${target.slug}.tmp.jpg`)

    const healthy = await isHealthyLiveSite(target.url)
    if (!healthy) {
      console.warn(`[thumbnails] SKIP ${target.slug} (${target.url}) — site returned non-200 or paused page; keeping existing thumbnail`)
      failed++
      continue
    }

    let rawBuffer = null
    let source = ""

    if (chromeBin) {
      try {
        rawBuffer = await captureWithChromeCli(chromeBin, target.url, tmpPng)
        source = "chrome"
      } catch (err) {
        console.warn(`[thumbnails] Chrome failed for ${target.slug} (${target.url}): ${err?.message || err}`)
      } finally {
        await fs.unlink(tmpPng).catch(() => {})
      }
    }

    if (!rawBuffer || rawBuffer.byteLength < MIN_VALID_BYTES) {
      rawBuffer = await captureViaApi(target.url, { preferMicrolink: Boolean(target.preferMicrolink) })
      source = "api"
    }

    if (!rawBuffer || rawBuffer.byteLength < MIN_VALID_BYTES) {
      console.error(`[thumbnails] FAILED ${target.slug} (${target.url}) — keeping existing thumbnail`)
      failed++
      continue
    }

    try {
      const byteLength = await optimizeToJpg(sharpLib, rawBuffer, tmpJpg)
      if (byteLength < MIN_VALID_BYTES) {
        throw new Error(`Optimized image too small (${byteLength} bytes)`)
      }

      await fs.rename(tmpJpg, finalPath)
      updated++
      manifestEntries[target.slug] = {
        url: target.url,
        updatedAt: new Date().toISOString(),
        bytes: byteLength,
        source,
      }
      console.log(`[thumbnails] OK ${target.slug}.jpg (${Math.round(byteLength / 1024)} KB via ${source})`)
    } catch (err) {
      await fs.unlink(tmpJpg).catch(() => {})
      console.error(`[thumbnails] ERROR optimizing ${target.slug}: ${err?.message || err}`)
      failed++
    }
  }

  // Merge into public/projects/manifest.json
  const manifestPath = path.join(PROJECTS_DIR, "manifest.json")
  let existing = {}
  try {
    existing = JSON.parse(await fs.readFile(manifestPath, "utf8"))
  } catch {
    // first run
  }
  const merged = {
    updatedAt: new Date().toISOString(),
    intervalHours: Number(process.env.THUMBNAIL_TTL_HOURS || 24),
    items: { ...(existing.items || {}), ...manifestEntries },
  }
  await fs.writeFile(manifestPath, `${JSON.stringify(merged, null, 2)}\n`, "utf8")

  console.log(`[thumbnails] Done: ${updated} updated, ${failed} failed.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
