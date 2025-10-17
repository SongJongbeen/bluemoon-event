#!/bin/bash
cd /home/ec2-user/bluemoon-event

# 기존 터널 프로세스 종료
pkill -f cloudflared

# Cloudflare Tunnel 백그라운드 실행 (config.yml 사용)
nohup ./cloudflared tunnel run --config config.yml > cloudflare.log 2>&1 &

echo "Cloudflare Tunnel이 백그라운드에서 실행 중입니다."
echo "로그 확인: tail -f cloudflare.log"
echo "프로세스 확인: ps aux | grep cloudflared" 