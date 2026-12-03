#!/usr/bin/env bash
# One-time idempotent VPS bootstrap script for naser-web (Ubuntu 26.04 LTS).
# Run as user `ubuntu` (with sudo):
#   curl -fsSL https://raw.githubusercontent.com/nasenloch63/naser.solutions/main/deploy/vps-setup.sh | bash
set -euo pipefail

GITHUB_OWNER="nasenloch63"
REPOS=(
  "naser.solutions"
  "haze-chill_live"
  "haze-chill"
  "glace14"
  "dhv_kassel"
  "kgauto"
  "foodspottanger"
  "bapeboy069-tylers-designerz"
  "svetlanascakes"
  "casa-manolo"
  "verdi"
  "kassel-united"
)

echo "==> [1/8] Updating system packages & base tools..."
sudo apt-get update -y
sudo apt-get install -y curl git jq ufw fail2ban gnupg lsb-release ca-certificates debian-keyring debian-archive-keyring apt-transport-https build-essential

echo "==> [2/8] Configuring 4 GB swapfile (prevents OOM during Next.js builds)..."
if [[ ! -f /swapfile ]]; then
  sudo fallocate -l 4G /swapfile
  sudo chmod 600 /swapfile
  sudo mkswap /swapfile
  sudo swapon /swapfile
  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab >/dev/null
fi

echo "==> [3/8] Configuring firewall (UFW: SSH 22, HTTP 80, HTTPS 443) & fail2ban..."
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 443/udp
sudo ufw --force enable
sudo systemctl enable --now fail2ban

echo "==> [4/8] Installing Node.js 22 LTS & PM2..."
if ! command -v node >/dev/null 2>&1 || [[ "$(node -v)" != v22.* ]]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi
if ! command -v pm2 >/dev/null 2>&1; then
  sudo npm install -g pm2
fi

echo "==> [5/8] Installing Caddy (automatic HTTPS)..."
if ! command -v caddy >/dev/null 2>&1; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list >/dev/null
  sudo apt-get update -y
  sudo apt-get install -y caddy
fi

echo "==> [6/8] Installing & configuring local PostgreSQL..."
sudo apt-get install -y postgresql postgresql-contrib
sudo systemctl enable --now postgresql

PG_PASS_FILE="/var/www/uploads/naser-solutions/.pg_password"
sudo mkdir -p /var/www/sites /var/www/uploads/naser-solutions/media /var/www/uploads/naser-solutions/attachments /var/backups/naser
sudo chown -R "$USER:$USER" /var/www/sites /var/www/uploads /var/backups/naser

if [[ ! -f "$PG_PASS_FILE" ]]; then
  PG_PASSWORD="$(openssl rand -hex 24)"
  printf '%s' "$PG_PASSWORD" > "$PG_PASS_FILE"
  chmod 600 "$PG_PASS_FILE"
else
  PG_PASSWORD="$(cat "$PG_PASS_FILE")"
fi

sudo -u postgres psql -tAc "SELECT 1 FROM pg_roles WHERE rolname='naser'" | grep -q 1 || \
  sudo -u postgres psql -c "CREATE USER naser WITH PASSWORD '${PG_PASSWORD}';"
sudo -u postgres psql -tAc "SELECT 1 FROM pg_database WHERE datname='naser_solutions'" | grep -q 1 || \
  sudo -u postgres psql -c "CREATE DATABASE naser_solutions OWNER naser;"
sudo -u postgres psql -d naser_solutions -c "CREATE SCHEMA IF NOT EXISTS payload AUTHORIZATION naser;"

echo "==> [7/8] Cloning repositories & installing deploy tooling..."
for repo in "${REPOS[@]}"; do
  if [[ ! -d "/var/www/sites/${repo}/.git" ]]; then
    git clone "https://github.com/${GITHUB_OWNER}/${repo}.git" "/var/www/sites/${repo}"
  else
    git -C "/var/www/sites/${repo}" pull --ff-only || true
  fi
done

# Create initial .env template for naser.solutions if missing
ENV_FILE="/var/www/sites/naser.solutions/.env"
if [[ ! -f "$ENV_FILE" ]]; then
  PAYLOAD_SECRET_GEN="$(openssl rand -hex 32)"
  cat > "$ENV_FILE" <<EOF
NODE_ENV=production
NEXT_PUBLIC_SERVER_URL=https://www.naser-solutions.de
DATABASE_URL=postgresql://naser:${PG_PASSWORD}@127.0.0.1:5432/naser_solutions
PAYLOAD_SECRET=${PAYLOAD_SECRET_GEN}
STORAGE_DIR=/var/www/uploads/naser-solutions
STRATO_SMTP_PASSWORD=REPLACE_WITH_YOUR_STRATO_SMTP_PASSWORD
EOF
  chmod 600 "$ENV_FILE"
  echo ">>> Created ${ENV_FILE} — please set STRATO_SMTP_PASSWORD (and PAYLOAD_SECRET if migrating existing sessions)."
fi

sudo install -m 755 /var/www/sites/naser.solutions/deploy/deploy-site.sh /usr/local/bin/deploy-site.sh
sudo install -m 644 /var/www/sites/naser.solutions/deploy/Caddyfile /etc/caddy/Caddyfile

# Nightly backup cron (Postgres + Uploads, 14-day retention)
sudo tee /etc/cron.daily/naser-backup >/dev/null <<'CRON'
#!/usr/bin/env bash
set -euo pipefail
STAMP="$(date +%F)"
BACKUP_DIR="/var/backups/naser"
mkdir -p "$BACKUP_DIR"
sudo -u postgres pg_dump -Fc naser_solutions > "${BACKUP_DIR}/naser_solutions_${STAMP}.dump"
tar -czf "${BACKUP_DIR}/uploads_${STAMP}.tar.gz" -C /var/www/uploads naser-solutions
find "$BACKUP_DIR" -type f -mtime +14 -delete
CRON
sudo chmod 755 /etc/cron.daily/naser-backup

echo "==> [8/8] Building all 12 projects, starting PM2 & reloading Caddy..."
for repo in "${REPOS[@]}"; do
  /usr/local/bin/deploy-site.sh "$repo"
done

pm2 startOrReload /var/www/sites/naser.solutions/deploy/ecosystem.config.cjs --update-env
pm2 save
sudo env PATH="$PATH:/usr/bin" pm2 startup systemd -u "$USER" --hp "$HOME" >/dev/null || true

sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl enable --now caddy
sudo systemctl reload caddy

echo ""
echo "====================================================================="
echo " VPS SETUP COMPLETE!"
echo " Next steps:"
echo " 1) Add your SSH public key to ~/.ssh/authorized_keys, then disable"
echo "    PasswordAuthentication in /etc/ssh/sshd_config & reload ssh."
echo " 2) Run deploy/migrate-from-vercel.sh to import your old Postgres DB"
echo "    and Vercel Blob files into this VPS."
echo " 3) Update STRATO_SMTP_PASSWORD in /var/www/sites/naser.solutions/.env"
echo "    and run: pm2 reload naser.solutions --update-env"
echo " 4) Point DNS A-records (@, www, *) -> 185.117.3.118"
echo "====================================================================="
