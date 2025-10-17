#!/bin/bash

case "$1" in
    start)
        echo "=== Bluemoon Event 애플리케이션 시작 ==="
        pm2 start ecosystem.config.js
        pm2 save
        ;;
    stop)
        echo "=== Bluemoon Event 애플리케이션 중지 ==="
        pm2 stop all
        ;;
    restart)
        echo "=== Bluemoon Event 애플리케이션 재시작 ==="
        pm2 restart all
        ;;
    status)
        echo "=== 현재 상태 확인 ==="
        pm2 status
        ;;
    logs)
        echo "=== 로그 확인 ==="
        pm2 logs --lines 20
        ;;
    monitor)
        echo "=== 실시간 모니터링 ==="
        pm2 monit
        ;;
    *)
        echo "사용법: $0 {start|stop|restart|status|logs|monitor}"
        echo ""
        echo "명령어 설명:"
        echo "  start   - 애플리케이션 시작"
        echo "  stop    - 애플리케이션 중지"
        echo "  restart - 애플리케이션 재시작"
        echo "  status  - 현재 상태 확인"
        echo "  logs    - 로그 확인"
        echo "  monitor - 실시간 모니터링"
        echo ""
        echo "접속 정보:"
        echo "  로컬: http://localhost:5000"
        echo "  도메인: https://bluemoon-event.com"
        exit 1
        ;;
esac 