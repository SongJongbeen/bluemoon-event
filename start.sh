#!/bin/bash

# 로그 폴더 생성
mkdir -p logs

# PM2로 앱 시작
pm2 start ecosystem.config.js

# PM2 상태 확인
pm2 status

# 부팅 시 자동 시작 설정
pm2 startup
pm2 save

echo "starting Bluemoon Event App"
echo "check logs: pm2 logs bluemoon-event"
