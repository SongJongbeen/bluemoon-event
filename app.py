from flask import Flask, render_template
import markdown
import os

app = Flask(__name__)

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

@app.route('/')
def index():
    # 운영진의 편지 - 메인 페이지
    letter_content = read_markdown_file('letter.md')
    return render_template('letter.html', content=letter_content)

@app.route('/materials')
def materials():
    # 자료 페이지
    return render_template('materials.html')

@app.route('/roadmap')
def roadmap():
    # 로드맵 페이지
    return render_template('roadmap.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)
