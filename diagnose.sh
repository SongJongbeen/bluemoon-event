# 현재 localhost 테스트
curl http://localhost

# 만약 여전히 502가 나온다면
sudo systemctl restart nginx
sleep 2
curl http://localhost


# # 1. Public IP 확인
# echo "Public IP:"
# curl -s ifconfig.me
# echo ""

# # 2. 로컬호스트 테스트 (이건 작동해야 함)
# echo "Localhost 테스트:"
# curl -I http://localhost

# # 3. Nginx 설정 파일 확인
# echo "Nginx 설정 확인:"
# sudo nginx -t

# # 4. Nginx 설정 파일 목록
# echo "Nginx 설정 파일들:"
# ls -la /etc/nginx/conf.d/

# # 5. bluemoon-event.conf 내용 확인
# echo "bluemoon-event.conf 내용:"
# cat /etc/nginx/conf.d/bluemoon-event.conf
