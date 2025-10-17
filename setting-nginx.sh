# 기존 설정 백업
sudo cp /etc/nginx/conf.d/bluemoon-event.conf /etc/nginx/conf.d/bluemoon-event.conf.backup

# 새 설정 작성
sudo tee /etc/nginx/conf.d/bluemoon-event.conf > /dev/null <<'EOF'
upstream bluemoon_app {
    server 127.0.0.1:8000;
}

server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name bluemoon-event.com www.bluemoon-event.com _;

    access_log /var/log/nginx/bluemoon_access.log;
    error_log /var/log/nginx/bluemoon_error.log;

    client_max_body_size 10M;

    location /static {
        alias /home/ec2-user/bluemoon-event/static;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    location / {
        proxy_pass http://bluemoon_app;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header CF-Connecting-IP $http_cf_connecting_ip;
        
        # 프록시 타임아웃 설정
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
}
EOF

# 기본 server 블록 비활성화
sudo mv /etc/nginx/conf.d/default.conf /etc/nginx/conf.d/default.conf.disabled 2>/dev/null || true

# Nginx 설정 테스트
sudo nginx -t

# Nginx 완전 재시작
sudo systemctl stop nginx
sudo systemctl start nginx

# 상태 확인
sudo systemctl status nginx
