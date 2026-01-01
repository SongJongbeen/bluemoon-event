from flask import Flask, render_template, request, jsonify
import markdown
import os
import csv
import threading

app = Flask(__name__)

# CSV 파일 경로
CSV_FILE = 'content/list.csv'
# 동시성 처리를 위한 락
csv_lock = threading.Lock()

# Markdown을 Jinja2 필터로 등록
@app.template_filter('markdown')
def markdown_filter(text):
    return markdown.markdown(text, extensions=['extra', 'nl2br'])

def read_markdown_file(filename):
    """Markdown 파일을 읽어오는 함수"""
    file_path = os.path.join('content', filename)
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            return f.read()
    except FileNotFoundError:
        return "파일을 찾을 수 없습니다."

def load_csv_data():
    """CSV 파일 읽기"""
    data = {}
    try:
        with open(CSV_FILE, 'r', encoding='utf-8-sig', newline='') as f:
            reader = csv.DictReader(f)
            for row in reader:
                # 컬럼명 trim (BOM 문제 대응)
                row = {k.strip(): v.strip() for k, v in row.items()}
                
                if 'subject' not in row or 'object' not in row:
                    print(f"Warning: Invalid row format: {row}")
                    continue
                
                subject = row['subject']
                obj = row['object']
                used = row.get('used', 'False').lower() == 'true'
                data[subject] = {'object': obj, 'used': used}
    except FileNotFoundError:
        print(f"Warning: {CSV_FILE} not found")
    except Exception as e:
        print(f"Error loading CSV: {e}")
    return data

def save_csv_data(data):
    """CSV 파일 쓰기"""
    try:
        with open(CSV_FILE, 'w', encoding='utf-8', newline='') as f:
            fieldnames = ['subject', 'object', 'used']
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            
            # 정렬해서 저장 (일관성 유지)
            for subject in sorted(data.keys()):
                info = data[subject]
                writer.writerow({
                    'subject': subject,
                    'object': info['object'],
                    'used': str(info['used'])
                })
    except Exception as e:
        print(f"Error saving CSV: {e}")
        raise

@app.route('/')
def index():
    # 운영진의 편지 - 메인 페이지
    rules_content = read_markdown_file('rules.md')
    return render_template('rules.html', content=rules_content)

@app.route('/retriever')
def retriever():
    # 마니또 조회 페이지
    return render_template('retriever.html')

@app.route('/api/query', methods=['POST'])
def query_manitto():
    """마니또 조회 API"""
    try:
        subject = request.json.get('subject', '').strip()
        return jsonify({'status': 'error', 'message': '이벤트가 종료되었습니다.'})
        
        if not subject:
            return jsonify({'status': 'error', 'message': '닉네임을 입력해주세요'})
        
        with csv_lock:
            data = load_csv_data()
            
            if subject not in data:
                return jsonify({'status': 'error', 'message': '등록되지 않은 닉네임입니다'})
            
            if data[subject]['used']:
                return jsonify({'status': 'used', 'message': '이미 조회된 닉네임입니다'})
            
            # 사용 처리
            manitto_name = data[subject]['object']
            data[subject]['used'] = True
            save_csv_data(data)
            
            return jsonify({'status': 'success', 'object': manitto_name})
    
    except Exception as e:
        print(f"Error in query_manitto: {e}")
        return jsonify({'status': 'error', 'message': '서버 오류가 발생했습니다'}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)
