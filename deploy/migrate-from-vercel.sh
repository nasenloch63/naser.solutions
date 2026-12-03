#!/usr/bin/env bash
# One-shot data migration from Vercel (Postgres + Vercel Blob) to local VPS.
# Usage on the VPS:
#   OLD_DATABASE_URL="postgresql://..." \
#   OLD_BLOB_READ_WRITE_TOKEN="vercel_blob_rw_..." \
#   bash /var/www/sites/naser.solutions/deploy/migrate-from-vercel.sh
set -euo pipefail

SITE_DIR="/var/www/sites/naser.solutions"
cd "$SITE_DIR"

if [[ ! -f ".env" ]]; then
  echo "Missing ${SITE_DIR}/.env — run vps-setup.sh first." >&2
  exit 1
fi

set -a
# shellcheck disable=SC1091
source ".env"
set +a

if [[ -n "${OLD_DATABASE_URL:-}" ]]; then
  echo "==> [1/2] Dumping old Postgres database & restoring into local PostgreSQL..."
  DUMP_FILE="/var/backups/naser/vercel_migration_$(date +%F_%H%M%S).dump"
  pg_dump --format=custom --no-owner --no-privileges "$OLD_DATABASE_URL" -f "$DUMP_FILE"
  pg_restore --clean --if-exists --no-owner --no-privileges --dbname="$DATABASE_URL" "$DUMP_FILE"
  echo ">>> Postgres migration complete (backup kept at ${DUMP_FILE})."
else
  echo "==> [1/2] OLD_DATABASE_URL not set; skipping Postgres migration."
fi

if [[ -n "${OLD_BLOB_READ_WRITE_TOKEN:-}" ]]; then
  echo "==> [2/2] Downloading all CMS media & portal attachments from Vercel Blob..."
  OLD_BLOB_READ_WRITE_TOKEN="$OLD_BLOB_READ_WRITE_TOKEN" \
  STORAGE_DIR="${STORAGE_DIR:-/var/www/uploads/naser-solutions}" \
  npx tsx scripts/migrate-vercel-blob-to-local.ts
  echo ">>> Blob migration complete."
else
  echo "==> [2/2] OLD_BLOB_READ_WRITE_TOKEN not set; skipping Blob migration."
fi

echo "==> Reloading naser.solutions..."
pm2 reload naser.solutions --update-env
echo "==> Migration finished!"
