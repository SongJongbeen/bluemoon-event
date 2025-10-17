module.exports = {
    apps: [{
      name: 'bluemoon-event',
      script: '/home/ec2-user/miniconda3/envs/bluemoon-event/bin/gunicorn',
      args: '-w 4 -b 127.0.0.1:8000 app:app',
      cwd: '/home/ec2-user/bluemoon-event',
      interpreter: 'none',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        FLASK_ENV: 'production'
      },
      error_file: '/home/ec2-user/bluemoon-event/logs/error.log',
      out_file: '/home/ec2-user/bluemoon-event/logs/out.log',
      log_file: '/home/ec2-user/bluemoon-event/logs/combined.log',
      time: true
    }]
  };
  