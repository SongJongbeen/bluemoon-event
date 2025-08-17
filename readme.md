# 아이콘 제어 시스템

간단한 웹사이트 제작

각각
빨강, 파랑, 흰색, 검은색 아이콘이 있고
옆에 ON/OFF가 있다.

밑에는 비밀번호를 입력하는 칸이 있고
비밀번호를 입력하면 ON/OFF 여부를 바꿀 수 있다

## 🚀 주요 기능

- 🔴 빨간색 아이콘
- 🔵 파란색 아이콘  
- ⚪ 흰색 아이콘
- ⚫ 검은색 아이콘
- 각 아이콘마다 ON/OFF 상태 표시
- 비밀번호 인증 후 아이콘 제어 가능
- **실시간 상태 동기화** - 모든 사용자가 동일한 상태 공유
- **외부 접속 지원** - 다른 기기에서도 접속 가능
- 반응형 웹 디자인

## 🔄 실시간 동기화

- 2초마다 자동으로 상태 업데이트
- 한 사용자가 변경하면 모든 사용자에게 즉시 반영
- 전역 상태 관리로 일관성 보장

## 🌐 외부 접속

- `0.0.0.0:5000`으로 모든 네트워크 인터페이스에서 접속 허용
- 로컬 네트워크 내의 다른 기기에서 접속 가능
- 외부 접속 주소 자동 표시 및 복사 기능

## 설치 및 실행

### 1. conda 가상환경 생성 및 활성화
```bash
conda create -n bluemoon-event python=3.9 -y
conda activate bluemoon-event
```

### 2. 의존성 설치
```bash
pip install Flask==2.3.3
```

### 3. 애플리케이션 실행
```bash
python app.py
```

### 4. 웹브라우저에서 접속
```
로컬: http://localhost:5000
외부: http://172.31.14.80:5000 (또는 서버 IP)
```

## 사용 방법

1. 웹페이지에 접속
2. 하단의 비밀번호 입력란에 `1234` 입력 후 인증 버튼 클릭
3. 인증 성공 시 각 아이콘의 ON/OFF 버튼이 활성화됨
4. 원하는 아이콘의 ON/OFF 버튼을 클릭하여 상태 변경
5. **다른 기기에서도 동일한 주소로 접속하면 실시간으로 상태 동기화됨**

## 기술 스택

- **Backend**: Python Flask
- **Frontend**: HTML5, CSS3, JavaScript
- **스타일링**: CSS Grid, Flexbox, CSS Transitions
- **인증**: Session-based authentication
- **상태 관리**: 전역 변수 기반 실시간 동기화
- **네트워크**: 모든 인터페이스에서 접속 허용 (0.0.0.0)

## 파일 구조

```
bluemoon-event/
├── app.py              # Flask 메인 애플리케이션
├── requirements.txt    # Python 의존성
├── templates/
│   └── index.html     # 메인 HTML 페이지
├── static/
│   ├── style.css      # CSS 스타일
│   └── script.js      # JavaScript 기능
└── readme.md          # 프로젝트 설명서
```

## 네트워크 설정

### 방화벽 설정 (필요시)
```bash
# CentOS/RHEL/Amazon Linux
sudo firewall-cmd --permanent --add-port=5000/tcp
sudo firewall-cmd --reload

# Ubuntu/Debian
sudo ufw allow 5000
```

### 보안 그룹 설정 (AWS EC2)
- 인바운드 규칙에 포트 5000 추가
- 소스: 0.0.0.0/0 (모든 IP 허용) 또는 특정 IP 범위

## 보안 참고사항

- 기본 비밀번호는 `1234`로 설정되어 있습니다
- 실제 운영환경에서는 안전한 비밀번호 해싱과 환경변수를 사용하세요
- `app.secret_key`를 안전한 랜덤 키로 변경하세요
- 외부 접속 허용 시 네트워크 보안을 고려하세요

## 문제 해결

### 외부에서 접속이 안 되는 경우
1. 방화벽 설정 확인
2. AWS 보안 그룹 설정 확인
3. 서버 IP 주소 확인 (`ip addr show` 또는 `hostname -I`)
4. Flask가 `0.0.0.0:5000`으로 실행되는지 확인
