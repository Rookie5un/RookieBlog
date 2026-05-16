---
title: "数据类型练习题"
description: "Python 数据类型配套练习，覆盖字符串、列表、字典、集合和综合数据处理题目。"
pubDate: 2026-05-17
tags: ["Python","基础篇","练习题"]
---
## 基础练习

### 1. 列表操作
创建一个包含 1-10 的列表，然后：
- 输出第 3 个元素
- 输出最后一个元素
- 输出前 5 个元素
- 反转列表

### 2. 字符串处理
给定字符串 "Python Programming"，完成：
- 转换为全大写
- 统计字母 'o' 出现的次数
- 将空格替换为下划线
- 判断是否以 "Python" 开头

### 3. 字典操作
创建一个学生信息字典，包含姓名、年龄、成绩，然后添加一个"班级"字段。

### 4. 集合运算
有两个集合 A = {1, 2, 3, 4, 5} 和 B = {4, 5, 6, 7, 8}，求：
- 并集
- 交集
- A 相对于 B 的差集

### 5. 类型转换
将字符串 "100" 转换为整数，然后加上 50，最后转回字符串。

## 进阶练习

### 6. 列表推导式
使用列表推导式生成 1-100 中所有能被 3 整除的数。

### 7. 字典统计
统计字符串 "hello world" 中每个字符出现的次数（不包括空格）。

### 8. 嵌套数据结构
创建一个包含 3 个学生信息的列表，每个学生是一个字典，包含姓名和成绩列表。

### 9. 数据去重
给定列表 [1, 2, 2, 3, 3, 3, 4, 4, 4, 4]，去重并保持原顺序。

### 10. 元组解包
有一个元组 (100, 200, 300)，将其解包到三个变量 a, b, c。

## 挑战题

### 11. 矩阵转置
给定二维列表（矩阵）：
```python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
```
将其转置（行列互换）。

### 12. 找出最常见的元素
给定列表 [1, 2, 3, 2, 1, 2, 3, 2, 4]，找出出现次数最多的元素。

## 参考答案

### 1. 列表操作
```python
numbers = list(range(1, 11))
print(numbers[2])        # 3
print(numbers[-1])       # 10
print(numbers[:5])       # [1, 2, 3, 4, 5]
numbers.reverse()
print(numbers)           # [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]
```

### 2. 字符串处理
```python
text = "Python Programming"
print(text.upper())                    # PYTHON PROGRAMMING
print(text.count('o'))                 # 2
print(text.replace(' ', '_'))          # Python_Programming
print(text.startswith("Python"))       # True
```

### 3. 字典操作
```python
student = {
    "name": "Alice",
    "age": 20,
    "score": 95
}
student["class"] = "CS101"
print(student)
```

### 4. 集合运算
```python
A = {1, 2, 3, 4, 5}
B = {4, 5, 6, 7, 8}

print(A | B)  # {1, 2, 3, 4, 5, 6, 7, 8}
print(A & B)  # {4, 5}
print(A - B)  # {1, 2, 3}
```

### 5. 类型转换
```python
num_str = "100"
num = int(num_str)
result = num + 50
result_str = str(result)
print(result_str)  # "150"
```

### 6. 列表推导式
```python
divisible_by_3 = [x for x in range(1, 101) if x % 3 == 0]
print(divisible_by_3)
```

### 7. 字典统计
```python
text = "hello world"
char_count = {}
for char in text:
    if char != ' ':
        char_count[char] = char_count.get(char, 0) + 1
print(char_count)

# 或使用字典推导式
from collections import Counter
char_count = Counter(text.replace(' ', ''))
print(dict(char_count))
```

### 8. 嵌套数据结构
```python
students = [
    {"name": "Alice", "scores": [85, 90, 88]},
    {"name": "Bob", "scores": [78, 82, 80]},
    {"name": "Charlie", "scores": [92, 95, 90]}
]

for student in students:
    avg = sum(student["scores"]) / len(student["scores"])
    print(f"{student['name']}: {avg:.2f}")
```

### 9. 数据去重
```python
numbers = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4]

# 方法 1: 使用 dict.fromkeys()
unique = list(dict.fromkeys(numbers))

# 方法 2: 手动实现
unique = []
for num in numbers:
    if num not in unique:
        unique.append(num)

print(unique)  # [1, 2, 3, 4]
```

### 10. 元组解包
```python
coords = (100, 200, 300)
a, b, c = coords
print(a, b, c)  # 100 200 300
```

### 11. 矩阵转置
```python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

# 方法 1: 使用列表推导式
transposed = [[row[i] for row in matrix] for i in range(len(matrix[0]))]

# 方法 2: 使用 zip
transposed = [list(row) for row in zip(*matrix)]

print(transposed)
# [[1, 4, 7], [2, 5, 8], [3, 6, 9]]
```

### 12. 找出最常见的元素
```python
numbers = [1, 2, 3, 2, 1, 2, 3, 2, 4]

# 方法 1: 使用 max 和 count
most_common = max(set(numbers), key=numbers.count)

# 方法 2: 使用 Counter
from collections import Counter
counter = Counter(numbers)
most_common = counter.most_common(1)[0][0]

print(most_common)  # 2
```
