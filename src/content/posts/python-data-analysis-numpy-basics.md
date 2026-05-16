---
title: "NumPy 基础"
description: "整理 NumPy 数组创建、属性、索引切片、形状变换、广播、矩阵运算、数据统计和实践案例。"
pubDate: 2026-05-17
tags: ["Python","数据分析","NumPy"]
---
## 概念讲解

NumPy（Numerical Python）是 Python 科学计算的基础库，提供高性能的多维数组对象和相关工具。

## 1. 安装和导入

```bash
pip install numpy
```

```python
import numpy as np
```

## 2. 创建数组

### 从列表创建

```python
# 一维数组
arr1 = np.array([1, 2, 3, 4, 5])
print(arr1)  # [1 2 3 4 5]

# 二维数组
arr2 = np.array([[1, 2, 3], [4, 5, 6]])
print(arr2)
# [[1 2 3]
#  [4 5 6]]

# 指定数据类型
arr3 = np.array([1, 2, 3], dtype=float)
print(arr3)  # [1. 2. 3.]
```

### 特殊数组

```python
# 全零数组
zeros = np.zeros((3, 4))

# 全一数组
ones = np.ones((2, 3))

# 单位矩阵
identity = np.eye(3)

# 等差数列
arange = np.arange(0, 10, 2)  # [0 2 4 6 8]

# 等分数列
linspace = np.linspace(0, 1, 5)  # [0.   0.25 0.5  0.75 1.  ]

# 随机数组
random = np.random.rand(3, 3)  # 0-1 之间的随机数
randint = np.random.randint(0, 10, (3, 3))  # 0-10 的随机整数
```

## 3. 数组属性

```python
arr = np.array([[1, 2, 3], [4, 5, 6]])

print(arr.shape)    # (2, 3) - 形状
print(arr.ndim)     # 2 - 维度
print(arr.size)     # 6 - 元素总数
print(arr.dtype)    # int64 - 数据类型
print(arr.itemsize) # 8 - 每个元素字节数
```

## 4. 数组索引和切片

```python
arr = np.array([[1, 2, 3, 4],
                [5, 6, 7, 8],
                [9, 10, 11, 12]])

# 索引
print(arr[0, 0])    # 1
print(arr[1, 2])    # 7
print(arr[-1, -1])  # 12

# 切片
print(arr[0, :])    # [1 2 3 4] - 第一行
print(arr[:, 1])    # [2 6 10] - 第二列
print(arr[0:2, 1:3])  # [[2 3] [6 7]]

# 布尔索引
print(arr[arr > 5])  # [ 6  7  8  9 10 11 12]
```

## 5. 数组运算

### 基本运算

```python
a = np.array([1, 2, 3, 4])
b = np.array([5, 6, 7, 8])

print(a + b)   # [ 6  8 10 12]
print(a - b)   # [-4 -4 -4 -4]
print(a * b)   # [ 5 12 21 32]
print(a / b)   # [0.2 0.33 0.43 0.5]
print(a ** 2)  # [ 1  4  9 16]

# 标量运算
print(a + 10)  # [11 12 13 14]
print(a * 2)   # [2 4 6 8]
```

### 数学函数

```python
arr = np.array([1, 4, 9, 16])

print(np.sqrt(arr))    # [1. 2. 3. 4.]
print(np.exp(arr))     # 指数
print(np.log(arr))     # 对数
print(np.sin(arr))     # 正弦
print(np.abs(arr))     # 绝对值
```

### 统计函数

```python
arr = np.array([[1, 2, 3],
                [4, 5, 6]])

print(np.sum(arr))        # 21 - 总和
print(np.mean(arr))       # 3.5 - 平均值
print(np.std(arr))        # 1.707... - 标准差
print(np.max(arr))        # 6 - 最大值
print(np.min(arr))        # 1 - 最小值
print(np.median(arr))     # 3.5 - 中位数

# 按轴统计
print(np.sum(arr, axis=0))   # [5 7 9] - 按列求和
print(np.sum(arr, axis=1))   # [6 15] - 按行求和
```

## 6. 数组变形

```python
arr = np.arange(12)

# 重塑
reshaped = arr.reshape(3, 4)
print(reshaped)

# 转置
transposed = reshaped.T
print(transposed)

# 展平
flattened = reshaped.flatten()
print(flattened)

# 添加维度
expanded = np.expand_dims(arr, axis=0)
print(expanded.shape)  # (1, 12)
```

## 7. 数组拼接

```python
a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])

# 垂直拼接
v_stack = np.vstack((a, b))
print(v_stack)
# [[1 2]
#  [3 4]
#  [5 6]
#  [7 8]]

# 水平拼接
h_stack = np.hstack((a, b))
print(h_stack)
# [[1 2 5 6]
#  [3 4 7 8]]

# 通用拼接
concatenated = np.concatenate((a, b), axis=0)
```

## 8. 广播机制

```python
# 不同形状的数组运算
a = np.array([[1, 2, 3],
              [4, 5, 6]])
b = np.array([10, 20, 30])

result = a + b  # b 自动广播到 a 的形状
print(result)
# [[11 22 33]
#  [14 25 36]]
```

## 9. 线性代数

```python
# 矩阵乘法
a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])

print(np.dot(a, b))  # 矩阵乘法
# [[19 22]
#  [43 50]]

# 或使用 @ 运算符
print(a @ b)

# 行列式
det = np.linalg.det(a)
print(det)  # -2.0

# 逆矩阵
inv = np.linalg.inv(a)
print(inv)

# 特征值和特征向量
eigenvalues, eigenvectors = np.linalg.eig(a)
```

## 实用案例

### 案例 1：图像处理基础

```python
# 创建一个简单的"图像"（灰度）
image = np.random.randint(0, 256, (100, 100))

# 图像增强
brightened = np.clip(image + 50, 0, 255)

# 图像反转
inverted = 255 - image

# 二值化
threshold = 128
binary = (image > threshold).astype(int) * 255
```

### 案例 2：数据标准化

```python
data = np.random.randn(100, 5)

# Z-score 标准化
mean = np.mean(data, axis=0)
std = np.std(data, axis=0)
normalized = (data - mean) / std

# Min-Max 标准化
min_val = np.min(data, axis=0)
max_val = np.max(data, axis=0)
scaled = (data - min_val) / (max_val - min_val)
```

### 案例 3：移动平均

```python
def moving_average(data, window_size):
    """计算移动平均"""
    weights = np.ones(window_size) / window_size
    return np.convolve(data, weights, mode='valid')

data = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
ma = moving_average(data, 3)
print(ma)  # [2. 3. 4. 5. 6. 7. 8. 9.]
```

## 最佳实践

1. **使用向量化操作**：避免 Python 循环
2. **预分配数组**：避免动态增长
3. **选择合适的数据类型**：节省内存
4. **使用视图而非副本**：提高性能

```python
# 不推荐
result = []
for i in range(1000):
    result.append(i ** 2)

# 推荐
result = np.arange(1000) ** 2
```

## 常见陷阱

### 1. 数组复制

```python
a = np.array([1, 2, 3])
b = a        # 引用，不是复制
c = a.copy() # 真正的复制
```

### 2. 浮点数精度

```python
a = np.array([0.1, 0.2, 0.3])
print(np.sum(a))  # 0.6000000000000001
```

## 扩展阅读

- [NumPy 官方文档](https://numpy.org/doc/)
- [NumPy 快速入门](https://numpy.org/doc/stable/user/quickstart.html)
