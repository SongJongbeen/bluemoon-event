from flask import Flask, render_template, request, jsonify, session
import os

app = Flask(__name__)
app.secret_key = 'your-secret-key-here'  # 실제 운영환경에서는 안전한 키를 사용하세요

# 성능 최적화 설정
app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 0  # 정적 파일 캐싱 비활성화
app.config['TEMPLATES_AUTO_RELOAD'] = False  # 템플릿 자동 리로드 비활성화
app.config['JSON_SORT_KEYS'] = False  # JSON 정렬 비활성화로 응답 속도 향상

# 기본 비밀번호 (실제 운영환경에서는 해시된 비밀번호를 사용하세요)
ADMIN_PASSWORD = "0327"

# 전역 아이콘 상태 (모든 사용자가 공유)
icons_state = {
    'red': False,
    'blue': False,
    'white': False,
    'black': False
}

@app.route('/')
def index():
    return render_template('index.html', icons_state=icons_state)

@app.route('/get_state')
def get_state():
    """현재 아이콘 상태를 반환하는 API - 최적화됨"""
    return jsonify(icons_state)

@app.route('/toggle', methods=['POST'])
def toggle_icon():
    data = request.get_json()
    icon_name = data.get('icon')
    
    if icon_name in icons_state:
        icons_state[icon_name] = not icons_state[icon_name]
        return jsonify({'success': True, 'state': icons_state[icon_name]})
    
    return jsonify({'success': False, 'error': 'Invalid icon name'})

@app.route('/verify_password', methods=['POST'])
def verify_password():
    data = request.get_json()
    password = data.get('password')
    
    if password == ADMIN_PASSWORD:
        session['authenticated'] = True
        return jsonify({'success': True, 'message': '인증 성공!'})
    else:
        return jsonify({'success': False, 'message': '비밀번호가 틀렸습니다.'})

@app.route('/check_auth')
def check_auth():
    return jsonify({'authenticated': session.get('authenticated', False)})

if __name__ == '__main__':
    # 외부 접속 허용 (0.0.0.0), 포트 5000
    # 성능 최적화를 위한 설정
    app.run(
        debug=False,  # 프로덕션 모드로 실행
        host='0.0.0.0', 
        port=5000,
        threaded=True,  # 멀티스레딩 활성화
        use_reloader=False,  # 자동 리로더 비활성화
        processes=1  # 단일 프로세스로 실행하여 메모리 사용량 최적화
    ) 
