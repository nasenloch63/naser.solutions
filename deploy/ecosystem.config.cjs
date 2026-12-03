// PM2 ecosystem configuration for all Node.js / Next.js apps on naser-web.
// Static sites (Vite/Astro/HTML) are served directly by Caddy with 0 MB RAM.
module.exports = {
  apps: [
    {
      name: 'naser.solutions',
      cwd: '/var/www/sites/naser.solutions',
      script: 'npm',
      args: 'run start -- -H 127.0.0.1 -p 3000',
      max_memory_restart: '512M',
      env: { NODE_ENV: 'production', PORT: 3000, HOSTNAME: '127.0.0.1' },
    },
    {
      name: 'haze-chill_live',
      cwd: '/var/www/sites/haze-chill_live',
      script: 'npm',
      args: 'run start -- -H 127.0.0.1 -p 3001',
      max_memory_restart: '350M',
      env: { NODE_ENV: 'production', PORT: 3001, HOSTNAME: '127.0.0.1' },
    },
    {
      name: 'haze-chill',
      cwd: '/var/www/sites/haze-chill',
      script: 'npm',
      args: 'run start -- -H 127.0.0.1 -p 3002',
      max_memory_restart: '350M',
      env: { NODE_ENV: 'production', PORT: 3002, HOSTNAME: '127.0.0.1' },
    },
    {
      name: 'glace14',
      cwd: '/var/www/sites/glace14',
      script: 'npm',
      args: 'run start -- -H 127.0.0.1 -p 3003',
      max_memory_restart: '350M',
      env: { NODE_ENV: 'production', PORT: 3003, HOSTNAME: '127.0.0.1' },
    },
    {
      name: 'dhv_kassel',
      cwd: '/var/www/sites/dhv_kassel',
      script: 'npm',
      args: 'run start',
      max_memory_restart: '350M',
      env: { NODE_ENV: 'production', PORT: 3004, HOSTNAME: '127.0.0.1' },
    },
    {
      name: 'kgauto',
      cwd: '/var/www/sites/kgauto',
      script: 'npm',
      args: 'run start -- -H 127.0.0.1 -p 3005',
      max_memory_restart: '350M',
      env: { NODE_ENV: 'production', PORT: 3005, HOSTNAME: '127.0.0.1' },
    },
    {
      name: 'foodspottanger',
      cwd: '/var/www/sites/foodspottanger',
      script: 'npm',
      args: 'run start -- -H 127.0.0.1 -p 3006',
      max_memory_restart: '350M',
      env: { NODE_ENV: 'production', PORT: 3006, HOSTNAME: '127.0.0.1' },
    },
  ],
}
