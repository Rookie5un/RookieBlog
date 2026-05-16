---
title: "Flask 入门"
description: "整理 Flask 安装、基础应用、路由、模板、请求响应、数据库、RESTful API、错误处理和部署要点。"
pubDate: 2026-05-17
tags: ["Python","Web开发","Flask"]
---
## 概念讲解

Flask 是一个轻量级的 Python Web 框架，简单易学，适合快速开发 Web 应用和 API。

## 1. 安装和基本应用

```bash
pip install flask
```

### 最简单的 Flask 应用

```python
from flask import Flask

app = Flask(__name__)

@app.route('/')
def hello():
    return 'Hello, Flask!'

if __name__ == '__main__':
    app.run(debug=True)
```

运行后访问 http://127.0.0.1:5000/

## 2. 路由

### 基本路由

```python
@app.route('/')
def index():
    return '首页'

@app.route('/about')
def about():
    return '关于页面'

@app.route('/contact')
def contact():
    return '联系我们'
```

### 动态路由

```python
@app.route('/user/<username>')
def show_user(username):
    return f'用户: {username}'

@app.route('/post/<int:post_id>')
def show_post(post_id):
    return f'文章 ID: {post_id}'

# 支持的类型转换器
# string: 默认，接受任何不包含斜杠的文本
# int: 整数
# float: 浮点数
# path: 类似 string，但接受斜杠
# uuid: UUID 字符串
```

### HTTP 方法

```python
from flask import request

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        return f'登录用户: {username}'
    return '显示登录表单'
```

## 3. 请求和响应

### 获取请求数据

```python
from flask import request

@app.route('/search')
def search():
    # 查询参数
    keyword = request.args.get('q', '')
    page = request.args.get('page', 1, type=int)
    return f'搜索: {keyword}, 页码: {page}'

@app.route('/submit', methods=['POST'])
def submit():
    # 表单数据
    name = request.form.get('name')
    email = request.form.get('email')
    
    # JSON 数据
    data = request.get_json()
    
    # 文件上传
    file = request.files.get('file')
    
    return 'Success'
```

### 返回响应

```python
from flask import jsonify, make_response, redirect, url_for

@app.route('/api/data')
def get_data():
    # 返回 JSON
    data = {'name': 'Alice', 'age': 25}
    return jsonify(data)

@app.route('/custom')
def custom_response():
    # 自定义响应
    response = make_response('Custom Response', 200)
    response.headers['X-Custom-Header'] = 'Value'
    return response

@app.route('/redirect-example')
def redirect_example():
    # 重定向
    return redirect(url_for('index'))
```

## 4. 模板

### 使用 Jinja2 模板

创建 `templates/index.html`：

```html
<!DOCTYPE html>
<html>
<head>
    <title>{{ title }}</title>
</head>
<body>
    <h1>欢迎, {{ username }}!</h1>
    
    {% if logged_in %}
        <p>你已登录</p>
    {% else %}
        <p>请登录</p>
    {% endif %}
    
    <ul>
    {% for item in items %}
        <li>{{ item }}</li>
    {% endfor %}
    </ul>
</body>
</html>
```

Python 代码：

```python
from flask import render_template

@app.route('/hello/<name>')
def hello(name):
    return render_template('index.html',
                         title='首页',
                         username=name,
                         logged_in=True,
                         items=['Python', 'Flask', 'Web'])
```

### 模板继承

`templates/base.html`：

```html
<!DOCTYPE html>
<html>
<head>
    <title>{% block title %}{% endblock %}</title>
</head>
<body>
    <nav>导航栏</nav>
    {% block content %}{% endblock %}
    <footer>页脚</footer>
</body>
</html>
```

`templates/page.html`：

```html
{% extends "base.html" %}

{% block title %}页面标题{% endblock %}

{% block content %}
    <h1>页面内容</h1>
{% endblock %}
```

## 5. 表单处理

### 使用 Flask-WTF

```bash
pip install flask-wtf
```

```python
from flask_wtf import FlaskForm
from wtforms import StringField, PasswordField, SubmitField
from wtforms.validators import DataRequired, Email, Length

app.config['SECRET_KEY'] = 'your-secret-key'

class LoginForm(FlaskForm):
    username = StringField('用户名', 
                          validators=[DataRequired(), Length(min=3, max=20)])
    password = PasswordField('密码', 
                            validators=[DataRequired(), Length(min=6)])
    submit = SubmitField('登录')

@app.route('/login', methods=['GET', 'POST'])
def login():
    form = LoginForm()
    if form.validate_on_submit():
        username = form.username.data
        password = form.password.data
        return f'登录成功: {username}'
    return render_template('login.html', form=form)
```

## 6. 数据库集成

### 使用 Flask-SQLAlchemy

```bash
pip install flask-sqlalchemy
```

```python
from flask_sqlalchemy import SQLAlchemy

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///app.db'
db = SQLAlchemy(app)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    
    def __repr__(self):
        return f'<User {self.username}>'

# 创建数据库
with app.app_context():
    db.create_all()

# CRUD 操作
@app.route('/users')
def list_users():
    users = User.query.all()
    return jsonify([{'id': u.id, 'username': u.username} for u in users])

@app.route('/user/<int:user_id>')
def get_user(user_id):
    user = User.query.get_or_404(user_id)
    return jsonify({'username': user.username, 'email': user.email})

@app.route('/user', methods=['POST'])
def create_user():
    data = request.get_json()
    user = User(username=data['username'], email=data['email'])
    db.session.add(user)
    db.session.commit()
    return jsonify({'id': user.id}), 201
```

## 7. RESTful API

```python
from flask import Flask, jsonify, request

app = Flask(__name__)

# 模拟数据库
books = [
    {'id': 1, 'title': 'Python 编程', 'author': '张三'},
    {'id': 2, 'title': 'Flask 开发', 'author': '李四'}
]

# 获取所有书籍
@app.route('/api/books', methods=['GET'])
def get_books():
    return jsonify(books)

# 获取单本书籍
@app.route('/api/books/<int:book_id>', methods=['GET'])
def get_book(book_id):
    book = next((b for b in books if b['id'] == book_id), None)
    if book:
        return jsonify(book)
    return jsonify({'error': 'Book not found'}), 404

# 创建书籍
@app.route('/api/books', methods=['POST'])
def create_book():
    data = request.get_json()
    new_book = {
        'id': len(books) + 1,
        'title': data['title'],
        'author': data['author']
    }
    books.append(new_book)
    return jsonify(new_book), 201

# 更新书籍
@app.route('/api/books/<int:book_id>', methods=['PUT'])
def update_book(book_id):
    book = next((b for b in books if b['id'] == book_id), None)
    if not book:
        return jsonify({'error': 'Book not found'}), 404
    
    data = request.get_json()
    book['title'] = data.get('title', book['title'])
    book['author'] = data.get('author', book['author'])
    return jsonify(book)

# 删除书籍
@app.route('/api/books/<int:book_id>', methods=['DELETE'])
def delete_book(book_id):
    global books
    books = [b for b in books if b['id'] != book_id]
    return '', 204
```

## 8. 错误处理

```python
@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

# 自定义异常
class ValidationError(Exception):
    pass

@app.errorhandler(ValidationError)
def handle_validation_error(error):
    return jsonify({'error': str(error)}), 400
```

## 9. 蓝图（Blueprint）

组织大型应用的模块化方式。

```python
# auth.py
from flask import Blueprint

auth_bp = Blueprint('auth', __name__, url_prefix='/auth')

@auth_bp.route('/login')
def login():
    return '登录页面'

@auth_bp.route('/logout')
def logout():
    return '退出登录'

# app.py
from auth import auth_bp

app.register_blueprint(auth_bp)
```

## 实用案例

### 完整的 TODO API

```python
from flask import Flask, jsonify, request
from datetime import datetime

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key'

todos = []
next_id = 1

@app.route('/api/todos', methods=['GET'])
def get_todos():
    return jsonify(todos)

@app.route('/api/todos', methods=['POST'])
def create_todo():
    global next_id
    data = request.get_json()
    
    todo = {
        'id': next_id,
        'title': data['title'],
        'completed': False,
        'created_at': datetime.now().isoformat()
    }
    todos.append(todo)
    next_id += 1
    
    return jsonify(todo), 201

@app.route('/api/todos/<int:todo_id>', methods=['PUT'])
def update_todo(todo_id):
    todo = next((t for t in todos if t['id'] == todo_id), None)
    if not todo:
        return jsonify({'error': 'Todo not found'}), 404
    
    data = request.get_json()
    todo['title'] = data.get('title', todo['title'])
    todo['completed'] = data.get('completed', todo['completed'])
    
    return jsonify(todo)

@app.route('/api/todos/<int:todo_id>', methods=['DELETE'])
def delete_todo(todo_id):
    global todos
    todos = [t for t in todos if t['id'] != todo_id]
    return '', 204

if __name__ == '__main__':
    app.run(debug=True)
```

## 最佳实践

1. **使用环境变量**：敏感信息不要硬编码
2. **启用调试模式**：开发时使用 `debug=True`
3. **使用蓝图**：组织大型应用
4. **错误处理**：提供友好的错误信息
5. **API 版本控制**：使用 `/api/v1/` 前缀

## 常见陷阱

### 1. 忘记设置 SECRET_KEY

```python
app.config['SECRET_KEY'] = 'your-secret-key-here'
```

### 2. 调试模式在生产环境

```python
# 生产环境不要使用 debug=True
if __name__ == '__main__':
    app.run(debug=False)
```

## 扩展阅读

- [Flask 官方文档](https://flask.palletsprojects.com/)
- [Flask Mega-Tutorial](https://blog.miguelgrinberg.com/post/the-flask-mega-tutorial-part-i-hello-world)
