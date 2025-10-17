#!/bin/bash

echo "=== PM2로 Bluemoon Event 애플리케이션 중지 ==="

# 1. 모든 프로세스 중지
echo "모든 프로세스 중지 중..."
pm2 stop all

# 2. 모든 프로세스 삭제
echo "모든 프로세스 삭제 중..."
pm2 delete all

# 3. 상태 확인
echo ""
echo "=== 중지 상태 확인 ==="
pm2 status

echo ""
echo "모든 프로플리케이션이 중지되었습니다."
echo "다시 시작하려면: ./start-pm2.sh" 