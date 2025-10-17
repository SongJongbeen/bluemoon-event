#!/bin/bash

echo "=== Bluemoon Event 도메인 연결 설정 ==="

# Nginx 설정 파일 복사
sudo cp bluemoon-event.conf /etc/nginx/conf.d/

# Nginx 설정 테스트
echo "Nginx 설정 테스트 중..."
sudo nginx -t

if [ $? -eq 0 ]; then
    echo "설정이 유효합니다. Nginx 재시작 중..."
    sudo systemctl reload nginx
    echo "Nginx 재시작 완료!"
else
    echo "Nginx 설정에 오류가 있습니다. 확인해주세요."
    exit 1
fi

# 방화벽 설정 (80, 443 포트 열기)
echo "방화벽 설정 중..."
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload

echo "=== 설정 완료! ==="
echo "이제 bluemoon-event.com으로 접속할 수 있습니다."
echo "도메인 DNS 설정이 완료되었는지 확인해주세요." 