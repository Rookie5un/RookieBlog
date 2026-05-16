---
title: "Python 面向对象编程"
description: "整理 Python 类与对象、构造方法、封装、继承、多态、类方法、静态方法和面向对象最佳实践。"
pubDate: 2026-05-17
tags: ["Python","进阶篇","面向对象"]
---
## 概念讲解

面向对象编程（OOP）是一种编程范式，将数据和操作数据的方法封装在一起，形成"对象"。Python 完全支持面向对象编程。

## 1. 类和对象

### 定义类

```python
class Dog:
    """狗类"""
    
    def __init__(self, name, age):
        """构造方法"""
        self.name = name
        self.age = age
    
    def bark(self):
        """实例方法"""
        print(f"{self.name} 汪汪叫！")
    
    def get_info(self):
        return f"{self.name} 今年 {self.age} 岁"

# 创建对象
dog1 = Dog("旺财", 3)
dog2 = Dog("小黑", 5)

# 调用方法
dog1.bark()  # 旺财 汪汪叫！
print(dog2.get_info())  # 小黑 今年 5 岁
```

### 类属性和实例属性

```python
class Circle:
    # 类属性（所有实例共享）
    pi = 3.14159
    
    def __init__(self, radius):
        # 实例属性（每个实例独有）
        self.radius = radius
    
    def area(self):
        return Circle.pi * self.radius ** 2

c1 = Circle(5)
c2 = Circle(10)

print(c1.area())  # 78.53975
print(c2.area())  # 314.159
print(Circle.pi)  # 3.14159
```

## 2. 继承

### 单继承

```python
class Animal:
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        pass

class Dog(Animal):
    def speak(self):
        return f"{self.name} 说：汪汪！"

class Cat(Animal):
    def speak(self):
        return f"{self.name} 说：喵喵！"

dog = Dog("旺财")
cat = Cat("咪咪")

print(dog.speak())  # 旺财 说：汪汪！
print(cat.speak())  # 咪咪 说：喵喵！
```

### 方法重写

```python
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def introduce(self):
        return f"我是 {self.name}，{self.age} 岁"

class Student(Person):
    def __init__(self, name, age, student_id):
        super().__init__(name, age)  # 调用父类构造方法
        self.student_id = student_id
    
    def introduce(self):
        # 重写父类方法
        return f"我是学生 {self.name}，学号 {self.student_id}"

student = Student("Alice", 20, "2021001")
print(student.introduce())
```

### 多继承

```python
class Flyable:
    def fly(self):
        print("我会飞")

class Swimmable:
    def swim(self):
        print("我会游泳")

class Duck(Flyable, Swimmable):
    def quack(self):
        print("嘎嘎叫")

duck = Duck()
duck.fly()    # 我会飞
duck.swim()   # 我会游泳
duck.quack()  # 嘎嘎叫
```

## 3. 封装

### 私有属性和方法

```python
class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner
        self.__balance = balance  # 私有属性（双下划线）
    
    def deposit(self, amount):
        """存款"""
        if amount > 0:
            self.__balance += amount
            return True
        return False
    
    def withdraw(self, amount):
        """取款"""
        if 0 < amount <= self.__balance:
            self.__balance -= amount
            return True
        return False
    
    def get_balance(self):
        """获取余额"""
        return self.__balance

account = BankAccount("Alice", 1000)
account.deposit(500)
print(account.get_balance())  # 1500
# print(account.__balance)  # AttributeError
```

### 属性装饰器

```python
class Person:
    def __init__(self, name, age):
        self._name = name
        self._age = age
    
    @property
    def age(self):
        """获取年龄"""
        return self._age
    
    @age.setter
    def age(self, value):
        """设置年龄"""
        if 0 < value < 150:
            self._age = value
        else:
            raise ValueError("年龄必须在 0-150 之间")
    
    @property
    def name(self):
        return self._name

person = Person("Alice", 25)
print(person.age)  # 25
person.age = 30    # 使用 setter
print(person.age)  # 30
```

## 4. 多态

```python
class Shape:
    def area(self):
        pass

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height
    
    def area(self):
        return self.width * self.height

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius
    
    def area(self):
        return 3.14159 * self.radius ** 2

def print_area(shape):
    """多态：接受任何 Shape 子类"""
    print(f"面积: {shape.area()}")

rect = Rectangle(5, 10)
circle = Circle(7)

print_area(rect)    # 面积: 50
print_area(circle)  # 面积: 153.93791
```

## 5. 魔法方法

### 常用魔法方法

```python
class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages
    
    def __str__(self):
        """字符串表示（用户友好）"""
        return f"《{self.title}》 by {self.author}"
    
    def __repr__(self):
        """对象表示（开发者友好）"""
        return f"Book('{self.title}', '{self.author}', {self.pages})"
    
    def __len__(self):
        """长度"""
        return self.pages
    
    def __eq__(self, other):
        """相等比较"""
        return self.title == other.title and self.author == other.author

book = Book("Python 编程", "张三", 500)
print(str(book))   # 《Python 编程》 by 张三
print(repr(book))  # Book('Python 编程', '张三', 500)
print(len(book))   # 500
```

### 运算符重载

```python
class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    
    def __add__(self, other):
        """加法"""
        return Vector(self.x + other.x, self.y + other.y)
    
    def __sub__(self, other):
        """减法"""
        return Vector(self.x - other.x, self.y - other.y)
    
    def __mul__(self, scalar):
        """数乘"""
        return Vector(self.x * scalar, self.y * scalar)
    
    def __str__(self):
        return f"Vector({self.x}, {self.y})"

v1 = Vector(2, 3)
v2 = Vector(1, 4)

print(v1 + v2)  # Vector(3, 7)
print(v1 - v2)  # Vector(1, -1)
print(v1 * 3)   # Vector(6, 9)
```

## 6. 类方法和静态方法

```python
class Date:
    def __init__(self, year, month, day):
        self.year = year
        self.month = month
        self.day = day
    
    @classmethod
    def from_string(cls, date_string):
        """类方法：创建对象的工厂方法"""
        year, month, day = map(int, date_string.split('-'))
        return cls(year, month, day)
    
    @staticmethod
    def is_leap_year(year):
        """静态方法：不需要访问实例或类"""
        return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)
    
    def __str__(self):
        return f"{self.year}-{self.month:02d}-{self.day:02d}"

# 使用类方法
date1 = Date(2024, 1, 1)
date2 = Date.from_string("2024-12-25")

print(date1)  # 2024-01-01
print(date2)  # 2024-12-25

# 使用静态方法
print(Date.is_leap_year(2024))  # True
```

## 实用案例

### 案例 1：学生管理系统

```python
class Student:
    def __init__(self, name, student_id):
        self.name = name
        self.student_id = student_id
        self.courses = {}
    
    def add_course(self, course_name, score):
        self.courses[course_name] = score
    
    def get_average(self):
        if not self.courses:
            return 0
        return sum(self.courses.values()) / len(self.courses)
    
    def __str__(self):
        avg = self.get_average()
        return f"{self.name} ({self.student_id}) - 平均分: {avg:.2f}"

# 使用
student = Student("Alice", "2021001")
student.add_course("数学", 95)
student.add_course("英语", 88)
student.add_course("物理", 92)
print(student)
```

### 案例 2：购物车

```python
class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

class ShoppingCart:
    def __init__(self):
        self.items = []
    
    def add_item(self, product, quantity=1):
        self.items.append({'product': product, 'quantity': quantity})
    
    def remove_item(self, product_name):
        self.items = [item for item in self.items 
                      if item['product'].name != product_name]
    
    def get_total(self):
        return sum(item['product'].price * item['quantity'] 
                   for item in self.items)
    
    def display(self):
        print("购物车内容:")
        for item in self.items:
            product = item['product']
            quantity = item['quantity']
            subtotal = product.price * quantity
            print(f"  {product.name} x{quantity} = ¥{subtotal:.2f}")
        print(f"总计: ¥{self.get_total():.2f}")

# 使用
cart = ShoppingCart()
cart.add_item(Product("Python 书籍", 89.5), 2)
cart.add_item(Product("鼠标", 59.9), 1)
cart.display()
```

## 最佳实践

1. **遵循单一职责原则**：一个类只负责一件事
2. **使用有意义的类名**：类名使用 PascalCase
3. **封装数据**：使用私有属性保护数据
4. **优先组合而非继承**：避免过深的继承层次
5. **添加文档字符串**：说明类的用途和方法

## 常见陷阱

### 1. 可变类属性

```python
# 错误
class MyClass:
    items = []  # 类属性，所有实例共享
    
    def add_item(self, item):
        self.items.append(item)

# 正确
class MyClass:
    def __init__(self):
        self.items = []  # 实例属性
```

### 2. 忘记 self

```python
class MyClass:
    def method(self):  # 必须有 self
        print("Hello")
```

## 扩展阅读

- [Python 类官方文档](https://docs.python.org/zh-cn/3/tutorial/classes.html)
- [Python 面向对象编程](https://docs.python.org/zh-cn/3/tutorial/classes.html)
