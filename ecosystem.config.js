module.exports = {
  apps: [
    {
      name: 'bluemoon-event',
      script: 'app.py',
      cwd: '/home/ec2-user/bluemoon-event',
      interpreter: '/home/ec2-user/miniconda3/envs/bluemoon-event/bin/python',
      env: {
        NODE_ENV: 'production',
        PORT: 5000
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      log_file: './logs/combined.log',
      out_file: './logs/out.log',
      error_file: './logs/error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z'
    },
    {
      name: 'cloudflare-tunnel',
      script: './cloudflared',
      args: 'tunnel --config config.yml run bluemoon-event',
      cwd: '/home/ec2-user/bluemoon-event',
      env: {
        NODE_ENV: 'production'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      log_file: './logs/cloudflare.log',
      out_file: './logs/cloudflare-out.log',
      error_file: './logs/cloudflare-error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z'
    }
  ]
}; 