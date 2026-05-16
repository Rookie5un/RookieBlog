---
title: "Python 数据类型"
description: "整理 Python 数字、字符串、列表、元组、字典、集合等核心数据类型及常用操作。"
pubDate: 2026-05-17
tags: ["Python","基础篇","数据类型"]
---
## 概念讲解

Python 有多种内置数据类型，用于存储不同类型的数据。主要分为：数字类型、序列类型、集合类型、映射类型和布尔类型。

## 1. 数字类型

### 整数（int）

整数没有大小限制，可以是任意大的数。

```python
# 整数
x = 100
y = -50
z = 0

# 大整数
big_num = 123456789012345678901234567890

# 不同进制
binary = 0b1010      # 二进制，值为 10
octal = 0o12         # 八进制，值为 10
hexadecimal = 0xA    # 十六进制，值为 10

print(binary, octal, hexadecimal)  # 10 10 10
```

### 浮点数（float）

```python
# 浮点数
pi = 3.14159
price = 19.99
negative = -0.5

# 科学计数法
large = 1.5e6    # 1500000.0
small = 2.5e-3   # 0.0025

# 浮点数精度问题
print(0.1 + 0.2)  # 0.30000000000000004
```

### 复数（complex）

```python
# 复数
c1 = 3 + 4j
c2 = complex(2, 5)  # 2+5j

print(c1.real)  # 实部: 3.0
print(c1.imag)  # 虚部: 4.0
```

### 数字运算

```python
# 基本运算
print(10 + 3)   # 13
print(10 - 3)   # 7
print(10 * 3)   # 30
print(10 / 3)   # 3.333...
print(10 // 3)  # 3（整除）
print(10 % 3)   # 1（取余）
print(10 ** 3)  # 1000（幂运算）

# 数学函数
print(abs(-5))      # 5（绝对值）
print(round(3.7))   # 4（四舍五入）
print(max(1, 5, 3)) # 5（最大值）
print(min(1, 5, 3)) # 1（最小值）
```

## 2. 字符串（str）

### 字符串定义

```python
# 单引号
s1 = 'Hello'

# 双引号
s2 = "World"

# 三引号（多行字符串）
s3 = '''这是
多行
字符串'''

s4 = """也可以
使用双引号"""

# 转义字符
s5 = "He said, \"Hello!\""
s6 = 'It\'s a book'
s7 = "第一行\n第二行"  # \n 换行
s8 = "C:\\Users\\name"  # \\ 表示 \

# 原始字符串（忽略转义）
s9 = r"C:\Users\name"
```

### 字符串操作

```python
text = "Hello, Python!"

# 索引（从 0 开始）
print(text[0])   # 'H'
print(text[-1])  # '!'（负索引从末尾开始）

# 切片
print(text[0:5])   # 'Hello'
print(text[7:])    # 'Python!'
print(text[:5])    # 'Hello'
print(text[::2])   # 'Hlo yhn!'（步长为 2）
print(text[::-1])  # '!nohtyP ,olleH'（反转）

# 长度
print(len(text))   # 14

# 拼接
s1 = "Hello"
s2 = "World"
print(s1 + " " + s2)  # 'Hello World'
print(s1 * 3)         # 'HelloHelloHello'

# 成员检查
print("Python" in text)     # True
print("Java" not in text)   # True
```

### 字符串方法

```python
text = "  Hello, Python!  "

# 大小写转换
print(text.upper())       # '  HELLO, PYTHON!  '
print(text.lower())       # '  hello, python!  '
print(text.capitalize())  # '  hello, python!  '
print(text.title())       # '  Hello, Python!  '

# 去除空白
print(text.strip())   # 'Hello, Python!'
print(text.lstrip())  # 'Hello, Python!  '
print(text.rstrip())  # '  Hello, Python!'

# 查找和替换
print(text.find("Python"))      # 9
print(text.replace("Python", "World"))  # '  Hello, World!  '

# 分割和连接
words = "apple,banana,orange".split(",")
print(words)  # ['apple', 'banana', 'orange']
print("-".join(words))  # 'apple-banana-orange'

# 判断
print("123".isdigit())    # True
print("abc".isalpha())    # True
print("abc123".isalnum()) # True
```

### 字符串格式化

```python
name = "Alice"
age = 25
price = 19.99

# f-string（推荐，Python 3.6+）
print(f"My name is {name}, I'm {age} years old")
print(f"Price: ${price:.2f}")  # 保留两位小数

# format() 方法
print("My name is {}, I'm {} years old".format(name, age))
print("My name is {0}, I'm {1} years old".format(name, age))
print("My name is {n}, I'm {a} years old".format(n=name, a=age))

# % 格式化（旧式）
print("My name is %s, I'm %d years old" % (name, age))
```

## 3. 列表（list）

列表是可变的有序序列。

```python
# 创建列表
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", 3.14, True]
nested = [[1, 2], [3, 4], [5, 6]]
empty = []

# 访问元素
print(numbers[0])   # 1
print(numbers[-1])  # 5

# 切片
print(numbers[1:4])  # [2, 3, 4]

# 修改元素
numbers[0] = 10
print(numbers)  # [10, 2, 3, 4, 5]

# 添加元素
numbers.append(6)        # 末尾添加
numbers.insert(0, 0)     # 指定位置插入
numbers.extend([7, 8])   # 扩展列表

# 删除元素
numbers.remove(10)       # 删除指定值
popped = numbers.pop()   # 删除并返回最后一个元素
del numbers[0]           # 删除指定索引

# 列表方法
print(len(numbers))      # 长度
print(numbers.count(2))  # 统计元素出现次数
print(numbers.index(3))  # 查找元素索引
numbers.sort()           # 排序
numbers.reverse()        # 反转
```

### 列表推导式

```python
# 基本形式
squares = [x**2 for x in range(10)]
print(squares)  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

# 带条件
evens = [x for x in range(20) if x % 2 == 0]
print(evens)  # [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]

# 嵌套
matrix = [[i*j for j in range(3)] for i in range(3)]
print(matrix)  # [[0, 0, 0], [0, 1, 2], [0, 2, 4]]
```

## 4. 元组（tuple）

元组是不可变的有序序列。

```python
# 创建元组
coordinates = (10, 20)
single = (1,)  # 单元素元组需要逗号
empty = ()

# 访问元素
print(coordinates[0])  # 10

# 元组不可修改
# coordinates[0] = 5  # TypeError

# 元组解包
x, y = coordinates
print(x, y)  # 10 20

# 元组方法
print(len(coordinates))
print(coordinates.count(10))
print(coordinates.index(20))
```

## 5. 字典（dict）

字典是键值对的无序集合。

```python
# 创建字典
person = {
    "name": "Alice",
    "age": 25,
    "city": "Beijing"
}

# 访问值
print(person["name"])        # 'Alice'
print(person.get("age"))     # 25
print(person.get("phone", "N/A"))  # 不存在返回默认值

# 修改和添加
person["age"] = 26
person["email"] = "alice@example.com"

# 删除
del person["city"]
removed = person.pop("email")

# 字典方法
print(person.keys())    # 所有键
print(person.values())  # 所有值
print(person.items())   # 所有键值对

# 遍历
for key, value in person.items():
    print(f"{key}: {value}")

# 字典推导式
squares = {x: x**2 for x in range(5)}
print(squares)  # {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}
```

## 6. 集合（set）

集合是无序的不重复元素集。

```python
# 创建集合
fruits = {"apple", "banana", "orange"}
numbers = set([1, 2, 3, 3, 4])  # {1, 2, 3, 4}
empty = set()  # 空集合

# 添加和删除
fruits.add("grape")
fruits.remove("banana")  # 不存在会报错
fruits.discard("pear")   # 不存在不报错

# 集合运算
a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print(a | b)  # 并集: {1, 2, 3, 4, 5, 6}
print(a & b)  # 交集: {3, 4}
print(a - b)  # 差集: {1, 2}
print(a ^ b)  # 对称差: {1, 2, 5, 6}

# 集合推导式
evens = {x for x in range(10) if x % 2 == 0}
```

## 7. 布尔类型（bool）

```python
# 布尔值
is_valid = True
is_empty = False

# 布尔运算
print(True and False)  # False
print(True or False)   # True
print(not True)        # False

# 真值测试
print(bool(0))         # False
print(bool(1))         # True
print(bool(""))        # False
print(bool("hello"))   # True
print(bool([]))        # False
print(bool([1, 2]))    # True
```

## 8. 类型转换

```python
# 转整数
print(int("123"))      # 123
print(int(3.14))       # 3
print(int(True))       # 1

# 转浮点数
print(float("3.14"))   # 3.14
print(float(5))        # 5.0

# 转字符串
print(str(123))        # '123'
print(str([1, 2, 3]))  # '[1, 2, 3]'

# 转列表
print(list("hello"))   # ['h', 'e', 'l', 'l', 'o']
print(list((1, 2, 3))) # [1, 2, 3]

# 转元组
print(tuple([1, 2, 3]))  # (1, 2, 3)

# 转集合
print(set([1, 2, 2, 3])) # {1, 2, 3}
```

## 实用案例

### 案例 1：学生成绩管理

```python
students = {
    "Alice": [85, 90, 88],
    "Bob": [78, 82, 80],
    "Charlie": [92, 95, 90]
}

for name, scores in students.items():
    average = sum(scores) / len(scores)
    print(f"{name}: 平均分 {average:.2f}")
```

### 案例 2：去重并排序

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3]
unique_sorted = sorted(set(numbers))
print(unique_sorted)  # [1, 2, 3, 4, 5, 6, 9]
```

### 案例 3：单词统计

```python
text = "hello world hello python world"
words = text.split()
word_count = {}

for word in words:
    word_count[word] = word_count.get(word, 0) + 1

print(word_count)  # {'hello': 2, 'world': 2, 'python': 1}
```

## 最佳实践

1. **选择合适的数据类型**：
   - 需要修改 → 列表
   - 不需要修改 → 元组
   - 需要去重 → 集合
   - 键值对 → 字典

2. **使用推导式**：简洁高效
3. **避免可变类型作为字典键**：使用不可变类型（字符串、数字、元组）
4. **字符串拼接**：大量拼接使用 `join()` 而非 `+`

## 常见陷阱

### 1. 列表是可变的

```python
a = [1, 2, 3]
b = a  # b 和 a 指向同一个列表
b.append(4)
print(a)  # [1, 2, 3, 4]

# 正确的复制方式
b = a.copy()  # 或 b = a[:]
```

### 2. 字典键必须是不可变类型

```python
# 错误
# d = {[1, 2]: "value"}  # TypeError

# 正确
d = {(1, 2): "value"}
```

## 扩展阅读

- [Python 数据类型官方文档](https://docs.python.org/zh-cn/3/library/stdtypes.html)
- [Python 序列类型](https://docs.python.org/zh-cn/3/library/stdtypes.html#sequence-types-list-tuple-range)
