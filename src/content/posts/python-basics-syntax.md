---
title: "Python 基本语法"
description: "整理 Python 变量、注释、缩进、命名规范、输入输出、运算符和基础语法最佳实践。"
pubDate: 2026-05-17
tags: ["Python","基础篇","语法"]
---
## 概念讲解

Python 以其简洁优雅的语法著称，本章将介绍 Python 的基本语法规则，包括变量、注释、缩进、命名规范等核心概念。

## 1. Hello World

```python
print("Hello, World!")
```

这是最简单的 Python 程序，`print()` 是内置函数，用于输出内容到控制台。

## 2. 变量

### 变量定义

Python 是动态类型语言，无需声明变量类型：

```python
# 整数
age = 25

# 浮点数
price = 19.99

# 字符串
name = "Alice"

# 布尔值
is_student = True

# 多重赋值
x, y, z = 1, 2, 3

# 相同值赋给多个变量
a = b = c = 0
```

### 变量特点

- **动态类型**：变量可以随时改变类型
- **无需声明**：直接赋值即可创建变量
- **大小写敏感**：`name` 和 `Name` 是不同的变量

```python
x = 10        # x 是整数
x = "hello"   # x 现在是字符串
x = [1, 2, 3] # x 现在是列表
```

## 3. 注释

### 单行注释

使用 `#` 符号：

```python
# 这是单行注释
x = 5  # 也可以在代码后面注释
```

### 多行注释

使用三引号（`'''` 或 `"""`）：

```python
'''
这是多行注释
可以写多行内容
通常用于文档字符串
'''

"""
这也是多行注释
推荐用于函数和类的文档说明
"""
```

### 文档字符串（Docstring）

```python
def greet(name):
    """
    向指定的人打招呼
    
    参数:
        name (str): 要打招呼的人的名字
    
    返回:
        str: 问候语
    """
    return f"Hello, {name}!"
```

## 4. 缩进

Python 使用缩进来表示代码块，这是 Python 的重要特性。

### 缩进规则

- **使用 4 个空格**（推荐）或 1 个 Tab
- **同一代码块必须使用相同的缩进**
- **不要混用空格和 Tab**

```python
# 正确的缩进
if True:
    print("This is indented")
    print("This is also indented")

# 错误的缩进（会报错）
if True:
    print("4 spaces")
  print("2 spaces - IndentationError!")
```

### 代码块示例

```python
# if 语句
if age >= 18:
    print("成年人")
    print("可以投票")
else:
    print("未成年人")

# 循环
for i in range(5):
    print(i)
    if i == 3:
        print("找到 3 了")

# 函数
def calculate(x, y):
    result = x + y
    return result
```

## 5. 命名规范

### 变量和函数命名

使用 **snake_case**（小写字母 + 下划线）：

```python
# 变量
user_name = "Alice"
total_count = 100
is_valid = True

# 函数
def calculate_total():
    pass

def get_user_info():
    pass
```

### 类命名

使用 **PascalCase**（每个单词首字母大写）：

```python
class UserAccount:
    pass

class ShoppingCart:
    pass
```

### 常量命名

使用 **UPPER_CASE**（全大写 + 下划线）：

```python
MAX_SIZE = 100
PI = 3.14159
DEFAULT_TIMEOUT = 30
```

### 命名规则

- **只能包含**：字母、数字、下划线
- **不能以数字开头**
- **不能使用 Python 关键字**
- **避免使用内置函数名**

```python
# 合法的命名
name = "Alice"
user_1 = "Bob"
_private = "secret"

# 非法的命名
1st_place = "Gold"  # 不能以数字开头
class = "A"         # class 是关键字
for = 10            # for 是关键字
```

### Python 关键字

```python
import keyword
print(keyword.kwlist)
```

输出：
```
['False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 
 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 
 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 
 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 
 'try', 'while', 'with', 'yield']
```

## 6. 输入输出

### 输出 - print()

```python
# 基本输出
print("Hello")

# 多个参数
print("Name:", "Alice", "Age:", 25)

# 指定分隔符
print("A", "B", "C", sep="-")  # 输出: A-B-C

# 指定结尾符
print("Hello", end=" ")
print("World")  # 输出: Hello World

# 格式化输出
name = "Alice"
age = 25
print(f"My name is {name}, I'm {age} years old")
```

### 输入 - input()

```python
# 获取用户输入（返回字符串）
name = input("请输入你的名字: ")
print(f"你好, {name}!")

# 输入数字需要类型转换
age = int(input("请输入你的年龄: "))
price = float(input("请输入价格: "))
```

## 7. 运算符

### 算术运算符

```python
a = 10
b = 3

print(a + b)   # 加法: 13
print(a - b)   # 减法: 7
print(a * b)   # 乘法: 30
print(a / b)   # 除法: 3.333...
print(a // b)  # 整除: 3
print(a % b)   # 取余: 1
print(a ** b)  # 幂运算: 1000
```

### 比较运算符

```python
x = 5
y = 10

print(x == y)  # 等于: False
print(x != y)  # 不等于: True
print(x > y)   # 大于: False
print(x < y)   # 小于: True
print(x >= y)  # 大于等于: False
print(x <= y)  # 小于等于: True
```

### 逻辑运算符

```python
a = True
b = False

print(a and b)  # 与: False
print(a or b)   # 或: True
print(not a)    # 非: False
```

### 赋值运算符

```python
x = 10

x += 5   # x = x + 5  -> 15
x -= 3   # x = x - 3  -> 12
x *= 2   # x = x * 2  -> 24
x /= 4   # x = x / 4  -> 6.0
x //= 2  # x = x // 2 -> 3.0
x %= 2   # x = x % 2  -> 1.0
x **= 3  # x = x ** 3 -> 1.0
```

## 8. 类型转换

```python
# 转换为整数
x = int("10")        # 字符串转整数: 10
y = int(3.14)        # 浮点数转整数: 3

# 转换为浮点数
a = float("3.14")    # 字符串转浮点数: 3.14
b = float(5)         # 整数转浮点数: 5.0

# 转换为字符串
s1 = str(100)        # 整数转字符串: "100"
s2 = str(3.14)       # 浮点数转字符串: "3.14"

# 转换为布尔值
print(bool(0))       # False
print(bool(1))       # True
print(bool(""))      # False
print(bool("hello")) # True
```

## 9. 实用案例

### 案例 1：计算器

```python
num1 = float(input("请输入第一个数字: "))
operator = input("请输入运算符 (+, -, *, /): ")
num2 = float(input("请输入第二个数字: "))

if operator == "+":
    result = num1 + num2
elif operator == "-":
    result = num1 - num2
elif operator == "*":
    result = num1 * num2
elif operator == "/":
    if num2 != 0:
        result = num1 / num2
    else:
        result = "错误：除数不能为零"
else:
    result = "错误：无效的运算符"

print(f"结果: {result}")
```

### 案例 2：温度转换

```python
celsius = float(input("请输入摄氏温度: "))
fahrenheit = (celsius * 9/5) + 32
print(f"{celsius}°C = {fahrenheit}°F")
```

### 案例 3：交换变量

```python
# 方法 1：使用临时变量
a = 5
b = 10
temp = a
a = b
b = temp
print(f"a = {a}, b = {b}")

# 方法 2：Python 特有的方式（推荐）
a = 5
b = 10
a, b = b, a
print(f"a = {a}, b = {b}")
```

## 最佳实践

1. **使用有意义的变量名**：`user_age` 比 `x` 更清晰
2. **遵循 PEP 8 规范**：Python 官方代码风格指南
3. **添加适当的注释**：解释复杂逻辑，而非显而易见的代码
4. **保持一致的缩进**：统一使用 4 个空格
5. **避免魔法数字**：使用常量代替硬编码的数字

```python
# 不好的写法
if age > 18:
    pass

# 好的写法
ADULT_AGE = 18
if age > ADULT_AGE:
    pass
```

## 常见陷阱

### 1. 缩进错误

```python
# 错误
if True:
print("This will cause IndentationError")

# 正确
if True:
    print("This is correct")
```

### 2. 变量名拼写错误

```python
user_name = "Alice"
print(username)  # NameError: name 'username' is not defined
```

### 3. 整数除法

```python
# Python 3 中 / 总是返回浮点数
print(10 / 3)   # 3.3333...
print(10 // 3)  # 3（整除）
```

## 扩展阅读

- [PEP 8 -- Style Guide for Python Code](https://pep8.org/)
- [Python 官方教程 - 基础](https://docs.python.org/zh-cn/3/tutorial/introduction.html)
- [Python 命名规范](https://www.python.org/dev/peps/pep-0008/#naming-conventions)
