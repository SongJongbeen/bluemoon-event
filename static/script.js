// 전역 변수
let currentState = {};
let isAuthenticated = false;
let stateUpdateInterval;

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    loadCurrentState();
    // 5초마다 상태 업데이트 (성능 개선)
    stateUpdateInterval = setInterval(loadCurrentState, 5000);

    // 외부 접속 주소 표시
    displayExternalUrl();

    // 초기에는 모든 토글 버튼을 비활성화
    disableToggleButtons();
});

// 외부 접속 주소 표시
function displayExternalUrl() {
    const urlElement = document.getElementById('external-url');
    if (urlElement) {
        // 현재 페이지의 호스트 정보를 가져와서 외부 접속 주소 생성
        const protocol = window.location.protocol;
        const hostname = window.location.hostname;
        const port = window.location.port;
        
        let externalUrl;
        if (hostname === 'localhost' || hostname === '127.0.0.1') {
            // 로컬호스트인 경우 서버의 실제 IP 주소 사용
            externalUrl = `${protocol}//172.31.14.80:5000`;
        } else {
            externalUrl = `${protocol}//${hostname}${port ? ':' + port : ''}`;
        }
        
        urlElement.textContent = externalUrl;
    }
}

// URL 복사 기능
function copyUrl() {
    const urlElement = document.getElementById('external-url');
    if (urlElement && urlElement.textContent !== '로딩 중...') {
        navigator.clipboard.writeText(urlElement.textContent).then(function() {
            // 복사 성공 메시지
            const copyBtn = document.querySelector('.copy-btn');
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '복사됨!';
            copyBtn.style.background = '#28a745';
            
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.background = '#6c757d';
            }, 2000);
        }).catch(function(err) {
            console.error('복사 실패:', err);
            alert('주소 복사에 실패했습니다.');
        });
    }
}

// 현재 상태 로드
function loadCurrentState() {
    fetch('/get_state')
        .then(response => response.json())
        .then(data => {
            // 상태가 변경된 경우에만 업데이트
            if (JSON.stringify(currentState) !== JSON.stringify(data)) {
                currentState = data;
                updateAllIconsDisplay();
            }
        })
        .catch(error => {
            console.error('상태 로드 실패:', error);
        });
}

// 모든 아이콘 표시 업데이트
function updateAllIconsDisplay() {
    Object.keys(currentState).forEach(iconName => {
        updateIconDisplay(iconName, currentState[iconName]);
    });
}

// 아이콘 토글 함수
function toggleIcon(iconName) {
    // 인증 상태를 다시 한번 확인
    if (!isAuthenticated) {
        alert('비밀번호를 먼저 입력해주세요!');
        return;
    }
    
    // 서버에 토글 요청
    fetch('/toggle', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ icon: iconName })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // 상태 즉시 업데이트
            currentState[iconName] = data.state;
            updateIconDisplay(iconName, data.state);
        } else {
            console.error('토글 실패:', data.error);
        }
    })
    .catch(error => {
        console.error('에러:', error);
        alert('토글 중 오류가 발생했습니다.');
    });
}

// 아이콘 표시 업데이트
function updateIconDisplay(iconName, isOn) {
    const icon = document.getElementById(`${iconName}-icon`);
    const status = document.getElementById(`${iconName}-status`);
    
    if (icon && status) {
        if (isOn) {
            icon.classList.add('active');
            status.textContent = 'ON';
            status.className = 'status on';
        } else {
            icon.classList.remove('active');
            status.textContent = 'OFF';
            status.className = 'status off';
        }
    }
}

// 비밀번호 인증 함수
function verifyPassword() {
    const password = document.getElementById('password-input').value;
    const messageDiv = document.getElementById('auth-message');
    
    if (!password) {
        showMessage('비밀번호를 입력해주세요.', 'error');
        return;
    }
    
    fetch('/verify_password', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password: password })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showMessage(data.message, 'success');
            document.getElementById('password-input').value = '';
            isAuthenticated = true;
            // 인증 성공 후 토글 버튼 활성화
            enableToggleButtons();
            // 인증 상태 표시 업데이트
            updateAuthStatusDisplay(true);
        } else {
            showMessage(data.message, 'error');
            isAuthenticated = false;
            // 인증 실패 시 토글 버튼 비활성화
            disableToggleButtons();
            // 인증 상태 표시 업데이트
            updateAuthStatusDisplay(false);
        }
    })
    .catch(error => {
        console.error('에러:', error);
        showMessage('인증 중 오류가 발생했습니다.', 'error');
        isAuthenticated = false;
        disableToggleButtons();
        // 인증 상태 표시 업데이트
        updateAuthStatusDisplay(false);
    });
}

// 인증 상태 표시 업데이트
function updateAuthStatusDisplay(authenticated) {
    const authStatus = document.getElementById('auth-status');
    const authIndicator = authStatus.querySelector('.auth-indicator');
    const authText = authStatus.querySelector('small');
    
    if (authenticated) {
        authStatus.className = 'auth-status authenticated';
        authIndicator.textContent = '🔓 인증됨';
        authText.textContent = '아이콘을 제어할 수 있습니다';
    } else {
        authStatus.className = 'auth-status';
        authIndicator.textContent = '🔒 인증 필요';
        authText.textContent = '비밀번호를 입력하여 아이콘을 제어할 수 있습니다';
    }
}

// 메시지 표시 함수
function showMessage(message, type) {
    const messageDiv = document.getElementById('auth-message');
    messageDiv.textContent = message;
    messageDiv.className = type;
    
    // 3초 후 메시지 제거
    setTimeout(() => {
        messageDiv.textContent = '';
        messageDiv.className = '';
    }, 3000);
}

// 인증 상태 확인 함수
function checkAuthStatus() {
    fetch('/check_auth')
        .then(response => response.json())
        .then(data => {
            isAuthenticated = data.authenticated;
            if (data.authenticated) {
                enableToggleButtons();
                updateAuthStatusDisplay(true);
            } else {
                disableToggleButtons();
                updateAuthStatusDisplay(false);
            }
        })
        .catch(error => {
            console.error('인증 상태 확인 실패:', error);
            isAuthenticated = false;
            disableToggleButtons();
            updateAuthStatusDisplay(false);
        });
}

// 토글 버튼 활성화
function enableToggleButtons() {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    toggleButtons.forEach(button => {
        button.disabled = false;
        button.style.opacity = '1';
        button.style.cursor = 'pointer';
        button.title = '클릭하여 ON/OFF 변경';
    });
}

// 토글 버튼 비활성화
function disableToggleButtons() {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    toggleButtons.forEach(button => {
        button.disabled = true;
        button.style.opacity = '0.5';
        button.style.cursor = 'not-allowed';
        button.title = '비밀번호 인증 후 사용 가능';
    });
}

// Enter 키로 비밀번호 입력
document.getElementById('password-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        verifyPassword();
    }
});

// 페이지 언로드 시 인터벌 정리
window.addEventListener('beforeunload', function() {
    if (stateUpdateInterval) {
        clearInterval(stateUpdateInterval);
    }
});
