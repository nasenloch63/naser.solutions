#!/usr/bin/env bash
# Installs a daily 04:00 AM cron job on the VPS to auto-refresh all live & demo website thumbnails
# Usage on VPS: bash /var/www/sites/naser.solutions/deploy/setup-thumbnail-cron.sh

set -euo pipefail

APP_DIR="${1:-/var/www/sites/naser.solutions}"
LOG_FILE="/var/log/naser-thumbnails.log"
CRON_SCHEDULE="${CRON_SCHEDULE:-0 4 * * *}"
CRON_CMD="cd ${APP_DIR} && /usr/bin/env npm run thumbnails:refresh >> ${LOG_FILE} 2>&1"

sudo touch "${LOG_FILE}"
sudo chown "$(whoami):$(whoami)" "${LOG_FILE}"

# Remove previous entry if present and add updated schedule
(crontab -l 2>/dev/null | grep -v "thumbnails:refresh" || true; echo "${CRON_SCHEDULE} ${CRON_CMD}") | crontab -

echo "Cronjob installiert: ${CRON_SCHEDULE}"
echo "Log-Datei: ${LOG_FILE}"
crontab -l | grep "thumbnails:refresh"
