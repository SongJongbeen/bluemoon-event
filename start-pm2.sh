#!/bin/bash

echo "=== PM2로 Bluemoon Event 애플리케이션 시작 ==="

# 1. PM2가 설치되어 있는지 확인
if ! command -v pm2 &> /dev/null; then
    echo "PM2가 설치되어 있지 않습니다. 설치를 진행합니다..."
    npm install -g pm2
fi

# 2. 기존 프로세스 중지 및 삭제
echo "기존 프로세스 정리 중..."
pm2 delete all 2>/dev/null || true

# 3. 애플리케이션 시작
echo "Bluemoon Event 애플리케이션 시작 중..."
pm2 start ecosystem.config.js

# 4. PM2 시작 스크립트 생성
pm2 startup
pm2 save

# 5. 상태 확인
echo ""
echo "=== 실행 상태 확인 ==="
pm2 status
pm2 logs --lines 10

echo ""
echo "=== 접속 정보 ==="
echo "로컬 접속: http://localhost:5000"
echo "도메인 접속: https://bluemoon-event.com"
echo ""
echo "로그 확인: pm2 logs"
echo "상태 확인: pm2 status"
echo "재시작: pm2 restart all"
echo "중지: pm2 stop all" 