---
title: "基本语法练习题"
description: "Python 基本语法配套练习，覆盖变量、表达式、输入输出、字符串拼接和运算优先级。"
pubDate: 2026-05-17
tags: ["Python","基础篇","练习题"]
---
## 基础练习

### 1. 变量与输出
编写程序，定义你的姓名、年龄、城市三个变量，并用一句话输出。

**期望输出**：
```
我叫张三，今年25岁，来自北京。
```

### 2. 简单计算
计算圆的面积和周长。提示：π = 3.14159

**输入**：半径 r = 5
**输出**：
```
面积: 78.53975
周长: 31.4159
```

### 3. 类型转换
将字符串 "123" 和 "456" 转换为整数并相加。

### 4. 交换变量
不使用第三个变量，交换 a 和 b 的值。

### 5. 用户输入
编写程序，询问用户的姓名和年龄，然后输出 "你好，[姓名]！你[年龄]岁了。"

### 6. 温度转换
编写程序将华氏温度转换为摄氏温度。公式：C = (F - 32) × 5/9

### 7. 判断奇偶
输入一个整数，判断它是奇数还是偶数。

### 8. 计算平均分
输入三门课程的成绩，计算平均分。

### 9. BMI 计算器
根据体重（kg）和身高（m）计算 BMI。公式：BMI = 体重 / (身高²)

### 10. 秒数转换
将总秒数转换为"小时:分钟:秒"格式。例如：3665秒 → 1:1:5

## 进阶练习

### 11. 多重赋值
使用一行代码同时给 x, y, z 赋值为 10, 20, 30。

### 12. 格式化输出
使用 f-string 输出：商品名称、单价、数量、总价，要求对齐美观。

### 13. 运算符优先级
不运行代码，写出以下表达式的结果：
```python
result = 10 + 5 * 2 ** 3 - 4 // 2
```

### 14. 逻辑运算
判断一个年份是否为闰年（能被4整除但不能被100整除，或能被400整除）。

### 15. 字符串拼接
有三个变量：first_name = "Zhang", last_name = "San", age = 25
用三种不同的方法拼接成："Zhang San is 25 years old"

## 挑战题

### 16. 数字反转
输入一个三位数，输出其反转后的数字。例如：123 → 321

### 17. 时间计算
小明早上 8:30 出发，骑车速度 15 km/h，目的地距离 12 km，计算到达时间。

## 参考答案

### 1. 变量与输出
```python
name = "张三"
age = 25
city = "北京"
print(f"我叫{name}，今年{age}岁，来自{city}。")
```

### 2. 简单计算
```python
PI = 3.14159
r = 5
area = PI * r ** 2
circumference = 2 * PI * r
print(f"面积: {area}")
print(f"周长: {circumference}")
```

### 3. 类型转换
```python
str1 = "123"
str2 = "456"
result = int(str1) + int(str2)
print(result)  # 579
```

### 4. 交换变量
```python
a = 10
b = 20
a, b = b, a
print(f"a = {a}, b = {b}")
```

### 5. 用户输入
```python
name = input("请输入你的姓名: ")
age = input("请输入你的年龄: ")
print(f"你好，{name}！你{age}岁了。")
```

### 6. 温度转换
```python
fahrenheit = float(input("请输入华氏温度: "))
celsius = (fahrenheit - 32) * 5 / 9
print(f"{fahrenheit}°F = {celsius:.2f}°C")
```

### 7. 判断奇偶
```python
num = int(input("请输入一个整数: "))
if num % 2 == 0:
    print(f"{num} 是偶数")
else:
    print(f"{num} 是奇数")
```

### 8. 计算平均分
```python
score1 = float(input("请输入第一门课成绩: "))
score2 = float(input("请输入第二门课成绩: "))
score3 = float(input("请输入第三门课成绩: "))
average = (score1 + score2 + score3) / 3
print(f"平均分: {average:.2f}")
```

### 9. BMI 计算器
```python
weight = float(input("请输入体重(kg): "))
height = float(input("请输入身高(m): "))
bmi = weight / (height ** 2)
print(f"你的 BMI 是: {bmi:.2f}")

if bmi < 18.5:
    print("体重过轻")
elif bmi < 24:
    print("体重正常")
elif bmi < 28:
    print("体重过重")
else:
    print("肥胖")
```

### 10. 秒数转换
```python
total_seconds = int(input("请输入总秒数: "))
hours = total_seconds // 3600
minutes = (total_seconds % 3600) // 60
seconds = total_seconds % 60
print(f"{hours}:{minutes}:{seconds}")
```

### 11. 多重赋值
```python
x, y, z = 10, 20, 30
```

### 12. 格式化输出
```python
product = "Python 书籍"
price = 89.5
quantity = 3
total = price * quantity

print(f"{'商品':<10} {'单价':>8} {'数量':>6} {'总价':>8}")
print(f"{product:<10} {price:>8.2f} {quantity:>6} {total:>8.2f}")
```

### 13. 运算符优先级
```python
# 2 ** 3 = 8
# 5 * 8 = 40
# 4 // 2 = 2
# 10 + 40 - 2 = 48
result = 10 + 5 * 2 ** 3 - 4 // 2
print(result)  # 48
```

### 14. 逻辑运算
```python
year = int(input("请输入年份: "))
is_leap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)
if is_leap:
    print(f"{year} 是闰年")
else:
    print(f"{year} 不是闰年")
```

### 15. 字符串拼接
```python
first_name = "Zhang"
last_name = "San"
age = 25

# 方法 1: 使用 +
result1 = first_name + " " + last_name + " is " + str(age) + " years old"

# 方法 2: 使用 f-string（推荐）
result2 = f"{first_name} {last_name} is {age} years old"

# 方法 3: 使用 format()
result3 = "{} {} is {} years old".format(first_name, last_name, age)

print(result1)
print(result2)
print(result3)
```

### 16. 数字反转
```python
num = int(input("请输入一个三位数: "))
reversed_num = (num % 10) * 100 + ((num // 10) % 10) * 10 + (num // 100)
print(f"反转后: {reversed_num}")

# 或使用字符串方法
num_str = input("请输入一个三位数: ")
reversed_str = num_str[::-1]
print(f"反转后: {reversed_str}")
```

### 17. 时间计算
```python
start_hour = 8
start_minute = 30
speed = 15  # km/h
distance = 12  # km

time_hours = distance / speed  # 0.8 小时
time_minutes = time_hours * 60  # 48 分钟

arrival_hour = start_hour
arrival_minute = start_minute + int(time_minutes)

if arrival_minute >= 60:
    arrival_hour += arrival_minute // 60
    arrival_minute = arrival_minute % 60

print(f"到达时间: {arrival_hour}:{arrival_minute:02d}")
```
