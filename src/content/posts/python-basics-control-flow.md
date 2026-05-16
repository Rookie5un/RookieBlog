---
title: "Python 控制流"
description: "整理 Python 条件判断、for 与 while 循环、break、continue、pass、循环嵌套和常见控制流技巧。"
pubDate: 2026-05-17
tags: ["Python","基础篇","控制流"]
---
## 概念讲解

控制流用于控制程序的执行顺序，包括条件判断、循环和流程控制语句。

## 1. 条件判断

### if 语句

```python
age = 18

if age >= 18:
    print("成年人")
```

### if-else 语句

```python
age = 16

if age >= 18:
    print("成年人")
else:
    print("未成年人")
```

### if-elif-else 语句

```python
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"成绩等级: {grade}")
```

### 嵌套 if

```python
age = 20
has_license = True

if age >= 18:
    if has_license:
        print("可以开车")
    else:
        print("需要考驾照")
else:
    print("年龄不够")
```

### 三元运算符

```python
age = 20
status = "成年人" if age >= 18 else "未成年人"
print(status)

# 等价于
if age >= 18:
    status = "成年人"
else:
    status = "未成年人"
```

## 2. for 循环

### 遍历序列

```python
# 遍历列表
fruits = ["apple", "banana", "orange"]
for fruit in fruits:
    print(fruit)

# 遍历字符串
for char in "Python":
    print(char)

# 遍历字典
person = {"name": "Alice", "age": 25, "city": "Beijing"}
for key, value in person.items():
    print(f"{key}: {value}")
```

### range() 函数

```python
# range(stop)
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

# range(start, stop)
for i in range(2, 6):
    print(i)  # 2, 3, 4, 5

# range(start, stop, step)
for i in range(0, 10, 2):
    print(i)  # 0, 2, 4, 6, 8

# 倒序
for i in range(10, 0, -1):
    print(i)  # 10, 9, 8, ..., 1
```

### enumerate()

```python
fruits = ["apple", "banana", "orange"]
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")

# 指定起始索引
for index, fruit in enumerate(fruits, start=1):
    print(f"{index}: {fruit}")
```

### zip()

```python
names = ["Alice", "Bob", "Charlie"]
ages = [25, 30, 35]
cities = ["Beijing", "Shanghai", "Guangzhou"]

for name, age, city in zip(names, ages, cities):
    print(f"{name}, {age}岁, 来自{city}")
```

## 3. while 循环

### 基本用法

```python
count = 0
while count < 5:
    print(count)
    count += 1
```

### 条件循环

```python
password = ""
while password != "123456":
    password = input("请输入密码: ")
    if password != "123456":
        print("密码错误，请重试")
print("密码正确！")
```

### 无限循环

```python
while True:
    command = input("输入命令 (quit 退出): ")
    if command == "quit":
        break
    print(f"执行命令: {command}")
```

## 4. break 语句

跳出整个循环。

```python
# 查找第一个偶数
numbers = [1, 3, 5, 8, 9, 10]
for num in numbers:
    if num % 2 == 0:
        print(f"找到第一个偶数: {num}")
        break

# 猜数字游戏
secret = 42
attempts = 0
max_attempts = 5

while attempts < max_attempts:
    guess = int(input("猜一个数字 (1-100): "))
    attempts += 1
    
    if guess == secret:
        print(f"恭喜！你猜对了，用了 {attempts} 次")
        break
    elif guess < secret:
        print("太小了")
    else:
        print("太大了")
else:
    print(f"游戏结束！答案是 {secret}")
```

## 5. continue 语句

跳过当前迭代，继续下一次循环。

```python
# 跳过偶数
for i in range(10):
    if i % 2 == 0:
        continue
    print(i)  # 只打印奇数

# 跳过空字符串
words = ["hello", "", "world", "", "python"]
for word in words:
    if not word:
        continue
    print(word)
```

## 6. pass 语句

占位符，什么都不做。

```python
# 占位符
for i in range(5):
    if i == 3:
        pass  # 稍后实现
    else:
        print(i)

# 空函数
def todo_function():
    pass  # 稍后实现

# 空类
class EmptyClass:
    pass
```

## 7. else 子句

### for-else

循环正常结束（没有 break）时执行 else。

```python
# 查找元素
numbers = [1, 3, 5, 7, 9]
target = 4

for num in numbers:
    if num == target:
        print(f"找到 {target}")
        break
else:
    print(f"没有找到 {target}")
```

### while-else

```python
count = 0
while count < 5:
    print(count)
    count += 1
else:
    print("循环正常结束")
```

## 8. 嵌套循环

```python
# 打印乘法表
for i in range(1, 10):
    for j in range(1, i + 1):
        print(f"{j}×{i}={i*j}", end="\t")
    print()

# 二维列表遍历
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

for row in matrix:
    for item in row:
        print(item, end=" ")
    print()
```

## 实用案例

### 案例 1：质数判断

```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

# 找出 1-100 的所有质数
primes = [num for num in range(2, 101) if is_prime(num)]
print(f"1-100 的质数: {primes}")
```

### 案例 2：斐波那契数列

```python
def fibonacci(n):
    fib = [0, 1]
    for i in range(2, n):
        fib.append(fib[i-1] + fib[i-2])
    return fib

print(fibonacci(10))  # [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

### 案例 3：菜单系统

```python
def show_menu():
    print("\n===== 菜单系统 =====")
    print("1. 查看信息")
    print("2. 添加信息")
    print("3. 删除信息")
    print("4. 退出")
    print("=" * 20)

while True:
    show_menu()
    choice = input("请选择操作 (1-4): ")
    
    if choice == "1":
        print("查看信息...")
    elif choice == "2":
        print("添加信息...")
    elif choice == "3":
        print("删除信息...")
    elif choice == "4":
        print("退出程序")
        break
    else:
        print("无效选择，请重试")
```

### 案例 4：数字金字塔

```python
n = 5
for i in range(1, n + 1):
    # 打印空格
    print(" " * (n - i), end="")
    # 打印数字
    for j in range(1, i + 1):
        print(j, end=" ")
    print()
```

输出：
```
    1 
   1 2 
  1 2 3 
 1 2 3 4 
1 2 3 4 5 
```

### 案例 5：成绩统计

```python
scores = []
while True:
    score_input = input("请输入成绩 (输入 'done' 结束): ")
    if score_input.lower() == 'done':
        break
    
    try:
        score = float(score_input)
        if 0 <= score <= 100:
            scores.append(score)
        else:
            print("成绩必须在 0-100 之间")
    except ValueError:
        print("请输入有效的数字")

if scores:
    print(f"\n总分: {sum(scores)}")
    print(f"平均分: {sum(scores) / len(scores):.2f}")
    print(f"最高分: {max(scores)}")
    print(f"最低分: {min(scores)}")
else:
    print("没有输入任何成绩")
```

## 最佳实践

1. **避免无限循环**：确保循环有退出条件
2. **使用 for 而非 while**：当知道迭代次数时
3. **合理使用 break 和 continue**：提高代码可读性
4. **避免过深的嵌套**：超过 3 层考虑重构
5. **使用推导式**：简单的循环可以用推导式替代

```python
# 不推荐
result = []
for i in range(10):
    if i % 2 == 0:
        result.append(i ** 2)

# 推荐
result = [i ** 2 for i in range(10) if i % 2 == 0]
```

## 常见陷阱

### 1. 修改正在迭代的列表

```python
# 错误
numbers = [1, 2, 3, 4, 5]
for num in numbers:
    if num % 2 == 0:
        numbers.remove(num)  # 可能跳过元素

# 正确
numbers = [1, 2, 3, 4, 5]
numbers = [num for num in numbers if num % 2 != 0]
```

### 2. 循环变量作用域

```python
for i in range(5):
    pass
print(i)  # 4（i 在循环外仍然可用）
```

### 3. 浮点数比较

```python
# 不推荐
x = 0.1 + 0.2
if x == 0.3:  # False
    print("相等")

# 推荐
import math
if math.isclose(x, 0.3):
    print("相等")
```

## 扩展阅读

- [Python 控制流官方文档](https://docs.python.org/zh-cn/3/tutorial/controlflow.html)
- [Python 循环技巧](https://docs.python.org/zh-cn/3/tutorial/datastructures.html#looping-techniques)
