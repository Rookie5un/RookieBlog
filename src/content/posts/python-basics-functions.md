---
title: "Python 函数"
description: "整理 Python 函数定义、参数、返回值、作用域、匿名函数、递归、文档字符串和函数最佳实践。"
pubDate: 2026-05-17
tags: ["Python","基础篇","函数"]
---
## 概念讲解

函数是组织好的、可重复使用的代码块，用于实现特定功能。函数提高了代码的模块化和复用性。

## 1. 函数定义

### 基本语法

```python
def greet():
    print("Hello, World!")

greet()  # 调用函数
```

### 带参数的函数

```python
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")  # Hello, Alice!
greet("Bob")    # Hello, Bob!
```

### 带返回值的函数

```python
def add(a, b):
    return a + b

result = add(3, 5)
print(result)  # 8
```

### 多个返回值

```python
def get_user_info():
    name = "Alice"
    age = 25
    city = "Beijing"
    return name, age, city  # 返回元组

name, age, city = get_user_info()
print(f"{name}, {age}, {city}")
```

## 2. 函数参数

### 位置参数

```python
def power(base, exponent):
    return base ** exponent

print(power(2, 3))  # 8
```

### 关键字参数

```python
def introduce(name, age, city):
    print(f"我是{name}，{age}岁，来自{city}")

introduce(name="Alice", age=25, city="Beijing")
introduce(age=30, city="Shanghai", name="Bob")  # 顺序可变
```

### 默认参数

```python
def greet(name, greeting="Hello"):
    print(f"{greeting}, {name}!")

greet("Alice")              # Hello, Alice!
greet("Bob", "Hi")          # Hi, Bob!
greet("Charlie", greeting="Hey")  # Hey, Charlie!
```

### 可变参数 (*args)

接收任意数量的位置参数。

```python
def sum_all(*numbers):
    total = 0
    for num in numbers:
        total += num
    return total

print(sum_all(1, 2, 3))        # 6
print(sum_all(1, 2, 3, 4, 5))  # 15
```

### 关键字可变参数 (**kwargs)

接收任意数量的关键字参数。

```python
def print_info(**info):
    for key, value in info.items():
        print(f"{key}: {value}")

print_info(name="Alice", age=25, city="Beijing")
# name: Alice
# age: 25
# city: Beijing
```

### 参数组合

参数顺序：位置参数 → 默认参数 → *args → **kwargs

```python
def complex_function(a, b, c=10, *args, **kwargs):
    print(f"a={a}, b={b}, c={c}")
    print(f"args={args}")
    print(f"kwargs={kwargs}")

complex_function(1, 2, 3, 4, 5, x=100, y=200)
# a=1, b=2, c=3
# args=(4, 5)
# kwargs={'x': 100, 'y': 200}
```

## 3. 变量作用域

### 局部变量

```python
def my_function():
    x = 10  # 局部变量
    print(x)

my_function()
# print(x)  # NameError: x 未定义
```

### 全局变量

```python
x = 100  # 全局变量

def my_function():
    print(x)  # 可以访问全局变量

my_function()  # 100
```

### global 关键字

```python
count = 0

def increment():
    global count  # 声明使用全局变量
    count += 1

increment()
increment()
print(count)  # 2
```

### nonlocal 关键字

```python
def outer():
    x = 10
    
    def inner():
        nonlocal x  # 引用外层函数的变量
        x += 5
    
    inner()
    print(x)  # 15

outer()
```

## 4. Lambda 函数

匿名函数，用于简单的单行表达式。

```python
# 普通函数
def square(x):
    return x ** 2

# Lambda 函数
square = lambda x: x ** 2

print(square(5))  # 25

# 多个参数
add = lambda x, y: x + y
print(add(3, 5))  # 8

# 在其他函数中使用
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x ** 2, numbers))
print(squared)  # [1, 4, 9, 16, 25]
```

## 5. 高阶函数

### map()

对序列中的每个元素应用函数。

```python
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x ** 2, numbers))
print(squared)  # [1, 4, 9, 16, 25]

# 多个序列
a = [1, 2, 3]
b = [4, 5, 6]
result = list(map(lambda x, y: x + y, a, b))
print(result)  # [5, 7, 9]
```

### filter()

过滤序列中的元素。

```python
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
evens = list(filter(lambda x: x % 2 == 0, numbers))
print(evens)  # [2, 4, 6, 8, 10]
```

### reduce()

累积计算序列中的元素。

```python
from functools import reduce

numbers = [1, 2, 3, 4, 5]
total = reduce(lambda x, y: x + y, numbers)
print(total)  # 15

# 求最大值
maximum = reduce(lambda x, y: x if x > y else y, numbers)
print(maximum)  # 5
```

## 6. 递归函数

函数调用自身。

```python
# 阶乘
def factorial(n):
    if n == 0 or n == 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))  # 120

# 斐波那契数列
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print([fibonacci(i) for i in range(10)])
# [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

## 7. 文档字符串

```python
def calculate_area(radius):
    """
    计算圆的面积
    
    参数:
        radius (float): 圆的半径
    
    返回:
        float: 圆的面积
    
    示例:
        >>> calculate_area(5)
        78.53975
    """
    import math
    return math.pi * radius ** 2

# 查看文档
print(calculate_area.__doc__)
help(calculate_area)
```

## 8. 函数注解

```python
def greet(name: str, age: int) -> str:
    return f"Hello, {name}! You are {age} years old."

print(greet("Alice", 25))

# 查看注解
print(greet.__annotations__)
# {'name': <class 'str'>, 'age': <class 'int'>, 'return': <class 'str'>}
```

## 实用案例

### 案例 1：温度转换器

```python
def celsius_to_fahrenheit(celsius):
    """摄氏度转华氏度"""
    return (celsius * 9/5) + 32

def fahrenheit_to_celsius(fahrenheit):
    """华氏度转摄氏度"""
    return (fahrenheit - 32) * 5/9

print(f"25°C = {celsius_to_fahrenheit(25):.2f}°F")
print(f"77°F = {fahrenheit_to_celsius(77):.2f}°C")
```

### 案例 2：列表统计

```python
def list_stats(numbers):
    """计算列表的统计信息"""
    return {
        'count': len(numbers),
        'sum': sum(numbers),
        'average': sum(numbers) / len(numbers),
        'max': max(numbers),
        'min': min(numbers)
    }

data = [85, 90, 78, 92, 88]
stats = list_stats(data)
for key, value in stats.items():
    print(f"{key}: {value}")
```

### 案例 3：密码验证器

```python
def validate_password(password):
    """
    验证密码强度
    要求：至少8位，包含大小写字母和数字
    """
    if len(password) < 8:
        return False, "密码长度至少8位"
    
    has_upper = any(c.isupper() for c in password)
    has_lower = any(c.islower() for c in password)
    has_digit = any(c.isdigit() for c in password)
    
    if not (has_upper and has_lower and has_digit):
        return False, "密码必须包含大小写字母和数字"
    
    return True, "密码强度合格"

is_valid, message = validate_password("Abc12345")
print(message)
```

### 案例 4：装饰器模式

```python
def timer(func):
    """计时装饰器"""
    import time
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} 执行时间: {end - start:.4f}秒")
        return result
    return wrapper

@timer
def slow_function():
    import time
    time.sleep(1)
    return "完成"

slow_function()
```

### 案例 5：缓存斐波那契

```python
def fibonacci_cached():
    cache = {}
    
    def fib(n):
        if n in cache:
            return cache[n]
        if n <= 1:
            return n
        cache[n] = fib(n - 1) + fib(n - 2)
        return cache[n]
    
    return fib

fib = fibonacci_cached()
print([fib(i) for i in range(20)])
```

## 最佳实践

1. **单一职责**：一个函数只做一件事
2. **有意义的命名**：函数名应清楚表达功能
3. **添加文档字符串**：说明函数用途、参数和返回值
4. **避免副作用**：尽量使用纯函数
5. **参数不宜过多**：超过 3-4 个考虑使用字典或对象

```python
# 不推荐
def create_user(name, age, email, phone, address, city, country):
    pass

# 推荐
def create_user(user_info):
    pass
```

## 常见陷阱

### 1. 可变默认参数

```python
# 错误
def add_item(item, items=[]):
    items.append(item)
    return items

print(add_item(1))  # [1]
print(add_item(2))  # [1, 2]（共享同一个列表）

# 正确
def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items
```

### 2. 修改全局变量

```python
# 不推荐
total = 0

def add(x):
    global total
    total += x

# 推荐
def add(total, x):
    return total + x

total = add(total, 5)
```

### 3. 递归深度

```python
import sys
sys.setrecursionlimit(10000)  # 设置递归深度限制

# 或使用迭代代替递归
def factorial_iterative(n):
    result = 1
    for i in range(1, n + 1):
        result *= i
    return result
```

## 扩展阅读

- [Python 函数官方文档](https://docs.python.org/zh-cn/3/tutorial/controlflow.html#defining-functions)
- [Python 函数式编程](https://docs.python.org/zh-cn/3/howto/functional.html)
