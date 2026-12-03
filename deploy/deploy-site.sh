#!/usr/bin/env bash
# Zero-downtime single-project deployer for naser-web.
# Usage: /usr/local/bin/deploy-site.sh <repo-name>
set -euo pipefail

PROJECT="${1:-}"
if [[ -z "$PROJECT" || ! "$PROJECT" =~ ^[a-zA-Z0-9._-]+$ ]]; then
  echo "Usage: $0 <project-name>" >&2
  exit 1
fi

SITE_DIR="/var/www/sites/${PROJECT}"
if [[ ! -d "$SITE_DIR/.git" ]]; then
  echo "Project directory not found: $SITE_DIR" >&2
  exit 1
fi

cd "$SITE_DIR"

# Load project .env if present (needed at build time for Next.js / Payload).
if [[ -f ".env" ]]; then
  set -a
  # shellcheck disable=SC1091
  source ".env"
  set +a
fi

echo "==> Updating ${PROJECT}..."
git fetch --prune origin
DEFAULT_BRANCH="$(git remote show origin | awk '/HEAD branch/ {print $NF}')"
git checkout "$DEFAULT_BRANCH"
git reset --hard "origin/${DEFAULT_BRANCH}"

if [[ -f "package.json" ]]; then
  echo "==> Installing dependencies for ${PROJECT}..."
  if [[ -f "package-lock.json" ]]; then
    npm ci --include=dev --include=optional
  else
    npm install --include=dev
  fi

  if node -e "const p=require('./package.json'); process.exit(p.scripts && p.scripts.build ? 0 : 1)"; then
    echo "==> Building ${PROJECT}..."
    NODE_OPTIONS="--max-old-space-size=1536" npm run build
  elif node -e "const p=require('./package.json'); process.exit(p.scripts && p.scripts['build:vercel'] ? 0 : 1)"; then
    echo "==> Building ${PROJECT} (web export)..."
    NODE_OPTIONS="--max-old-space-size=1536" npm run build:vercel
  fi
fi

# Reload PM2 process if this project runs under PM2.
if pm2 describe "$PROJECT" >/dev/null 2>&1; then
  echo "==> Reloading PM2 process ${PROJECT}..."
  pm2 reload "$PROJECT" --update-env
else
  echo "==> ${PROJECT} is static (served directly by Caddy)."
fi

echo "==> Done: ${PROJECT}"
