import { Pool } from 'pg'

const ORDER_BY_URL_PATTERN: Array<[string, number]> = [
  ['%kassel-united%', 1],
  ['%haze-chill.com%', 2],
  ['%glace14.com%', 3],
  ['%joes-garage.net%', 4],
  ['%westfalenhelp%', 5],
  ['%haze-chill-karte%', 6],
  ['/CMS', 7],
  ['%instagram.com%', 8],
]

async function run() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required.')
  }
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 15000, max: 1 })
  try {
    const deleted = await pool.query(
      `DELETE FROM payload.projects WHERE lower(slug) LIKE '%crypto-news%' OR lower(url) LIKE '%crypto-news%' RETURNING id, slug, url`,
    )
    console.info(`Deleted ${deleted.rowCount ?? 0} crypto-news project(s).`)

    for (const [pattern, order] of ORDER_BY_URL_PATTERN) {
      const updated = await pool.query(
        `UPDATE payload.projects SET "order" = $1 WHERE url ILIKE $2 RETURNING id, slug, url`,
        [order, pattern],
      )
      if (updated.rowCount) {
        console.info(`Set order=${order} for ${updated.rows.map(r => r.slug || r.url).join(', ')}`)
      }
    }
  } finally {
    await pool.end()
  }
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
