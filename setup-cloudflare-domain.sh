#!/bin/bash

echo "=== Cloudflare 도메인 연결 설정 ==="

# 1. Cloudflare 터널 로그인 확인
if [ ! -d "/home/ec2-user/.cloudflared" ]; then
    echo "Cloudflare 터널 로그인이 필요합니다."
    echo "다음 명령어를 실행해주세요:"
    echo "./cloudflared tunnel login"
    exit 1
fi

# 2. 기존 터널 확인
echo "기존 터널 목록:"
./cloudflared tunnel list

# 3. 새 터널 생성 (사용자 입력 필요)
echo ""
echo "새 터널을 생성하려면 다음 명령어를 실행하세요:"
echo "./cloudflared tunnel create bluemoon-event"
echo ""
echo "터널 ID를 받은 후 config.yml 파일을 수정해주세요."

# 4. 설정 파일 확인
if [ -f "config.yml" ]; then
    echo ""
    echo "현재 config.yml 내용:"
    cat config.yml
    echo ""
    echo "터널 ID가 올바르게 설정되었는지 확인해주세요."
else
    echo "config.yml 파일이 없습니다."
fi

# 5. 터널 시작
echo ""
echo "터널을 시작하려면 다음 명령어를 실행하세요:"
echo "./start-cloudflare.sh"

echo ""
echo "=== 설정 완료 후 확인사항 ==="
echo "1. bluemoon-event.com으로 접속 테스트"
echo "2. 로그 확인: tail -f cloudflare.log"
echo "3. 터널 상태 확인: ./cloudflared tunnel info bluemoon-event" 