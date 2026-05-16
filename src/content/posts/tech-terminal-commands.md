---
title: "终端指令教程"
description: "整理终端基础、文件目录操作、文本处理、进程网络、权限压缩、搜索查找和 Shell 技巧。"
pubDate: 2026-05-17
tags: ["技术栈","终端","Shell"]
---
## 目录
- [终端基础](#终端基础)
- [文件与目录操作](#文件与目录操作)
- [文本处理](#文本处理)
- [系统信息与管理](#系统信息与管理)
- [进程管理](#进程管理)
- [网络命令](#网络命令)
- [权限管理](#权限管理)
- [压缩与解压](#压缩与解压)
- [搜索与查找](#搜索与查找)
- [Shell 技巧](#shell-技巧)

---

## 终端基础

### 基本概念

- **Shell**：命令行解释器（bash、zsh、fish 等）
- **终端**：运行 Shell 的程序界面
- **命令格式**：`命令 [选项] [参数]`

### 常用快捷键

```bash
Ctrl + C        # 终止当前命令
Ctrl + D        # 退出当前 Shell（EOF）
Ctrl + Z        # 暂停当前进程
Ctrl + L        # 清屏（等同于 clear）
Ctrl + A        # 光标移到行首
Ctrl + E        # 光标移到行尾
Ctrl + U        # 删除光标前的内容
Ctrl + K        # 删除光标后的内容
Ctrl + W        # 删除光标前的一个单词
Ctrl + R        # 搜索历史命令
Tab             # 自动补全
↑/↓             # 浏览历史命令
```

### 帮助命令

```bash
man <command>       # 查看命令手册
<command> --help    # 查看命令帮助
which <command>     # 查看命令位置
type <command>      # 查看命令类型
```

---

## 文件与目录操作

### 导航命令

```bash
pwd                 # 显示当前目录路径
cd <directory>      # 切换目录
cd ~                # 回到家目录
cd -                # 回到上一次的目录
cd ..               # 回到上级目录
cd ../..            # 回到上两级目录
```

### 查看文件

```bash
ls                  # 列出文件
ls -l               # 详细列表
ls -a               # 显示隐藏文件
ls -lh              # 人类可读的文件大小
ls -lt              # 按修改时间排序
ls -lS              # 按文件大小排序
ls -R               # 递归显示子目录

tree                # 树状显示目录结构
tree -L 2           # 只显示 2 层
tree -a             # 显示隐藏文件
```

### 创建与删除

```bash
mkdir <dir>         # 创建目录
mkdir -p a/b/c      # 递归创建多级目录

touch <file>        # 创建空文件或更新时间戳

rm <file>           # 删除文件
rm -r <dir>         # 递归删除目录
rm -rf <dir>        # 强制递归删除（危险！）
rm -i <file>        # 删除前确认

rmdir <dir>         # 删除空目录
```

### 复制与移动

```bash
cp <src> <dest>     # 复制文件
cp -r <src> <dest>  # 递归复制目录
cp -i <src> <dest>  # 覆盖前确认
cp -u <src> <dest>  # 仅复制更新的文件

mv <src> <dest>     # 移动/重命名文件
mv -i <src> <dest>  # 覆盖前确认
```

### 查看文件内容

```bash
cat <file>          # 显示文件内容
cat -n <file>       # 显示行号

less <file>         # 分页查看（可上下滚动）
more <file>         # 分页查看（只能向下）

head <file>         # 显示前 10 行
head -n 20 <file>   # 显示前 20 行

tail <file>         # 显示后 10 行
tail -n 20 <file>   # 显示后 20 行
tail -f <file>      # 实时查看文件更新（日志）

wc <file>           # 统计行数、单词数、字节数
wc -l <file>        # 只统计行数
wc -w <file>        # 只统计单词数
```

---

## 文本处理

### grep - 文本搜索

```bash
grep "pattern" <file>           # 搜索文本
grep -i "pattern" <file>        # 忽略大小写
grep -r "pattern" <dir>         # 递归搜索目录
grep -n "pattern" <file>        # 显示行号
grep -v "pattern" <file>        # 反向匹配（不包含）
grep -c "pattern" <file>        # 统计匹配行数
grep -l "pattern" *.txt         # 只显示文件名
grep -A 3 "pattern" <file>      # 显示匹配行及后 3 行
grep -B 3 "pattern" <file>      # 显示匹配行及前 3 行
grep -C 3 "pattern" <file>      # 显示匹配行及前后 3 行
```

### sed - 流编辑器

```bash
sed 's/old/new/' <file>         # 替换每行第一个匹配
sed 's/old/new/g' <file>        # 替换所有匹配
sed -i 's/old/new/g' <file>     # 直接修改文件
sed -n '5,10p' <file>           # 打印第 5-10 行
sed '5d' <file>                 # 删除第 5 行
sed '/pattern/d' <file>         # 删除匹配行
```

### awk - 文本分析

```bash
awk '{print $1}' <file>         # 打印第一列
awk '{print $1, $3}' <file>     # 打印第 1 和第 3 列
awk -F: '{print $1}' /etc/passwd  # 指定分隔符为 :
awk '$3 > 100' <file>           # 打印第 3 列大于 100 的行
awk 'NR==5' <file>              # 打印第 5 行
awk 'NR>=5 && NR<=10' <file>    # 打印第 5-10 行
```

### sort - 排序

```bash
sort <file>                     # 按字母排序
sort -n <file>                  # 按数字排序
sort -r <file>                  # 反向排序
sort -u <file>                  # 去重排序
sort -k 2 <file>                # 按第 2 列排序
sort -t: -k 3 -n /etc/passwd    # 指定分隔符和列
```

### uniq - 去重

```bash
uniq <file>                     # 去除连续重复行
uniq -c <file>                  # 统计重复次数
uniq -d <file>                  # 只显示重复行
uniq -u <file>                  # 只显示不重复行
```

### cut - 列提取

```bash
cut -d: -f1 /etc/passwd         # 提取第 1 列（分隔符 :）
cut -c 1-10 <file>              # 提取每行第 1-10 个字符
cut -f 1,3 <file>               # 提取第 1 和第 3 列
```

### tr - 字符转换

```bash
tr 'a-z' 'A-Z' < file           # 小写转大写
tr -d '0-9' < file              # 删除数字
tr -s ' ' < file                # 压缩连续空格
```

---

## 系统信息与管理

### 系统信息

```bash
uname -a                # 显示系统信息
uname -r                # 显示内核版本
hostname                # 显示主机名
uptime                  # 显示运行时间和负载

date                    # 显示日期时间
date +%Y-%m-%d          # 自定义格式
cal                     # 显示日历

whoami                  # 显示当前用户
who                     # 显示登录用户
w                       # 显示登录用户及活动
```

### 磁盘管理

```bash
df -h                   # 显示磁盘使用情况
df -i                   # 显示 inode 使用情况

du -h <dir>             # 显示目录大小
du -sh <dir>            # 只显示总大小
du -h --max-depth=1     # 只显示一级子目录大小

free -h                 # 显示内存使用情况
```

### 系统监控

```bash
top                     # 实时显示进程信息
htop                    # 更友好的 top（需安装）

iostat                  # 显示 CPU 和 I/O 统计
vmstat                  # 显示虚拟内存统计
```

---

## 进程管理

### 查看进程

```bash
ps                      # 显示当前终端进程
ps aux                  # 显示所有进程
ps aux | grep <name>    # 搜索特定进程

pgrep <name>            # 根据名称查找进程 ID
pidof <name>            # 查找进程 ID
```

### 控制进程

```bash
kill <pid>              # 终止进程
kill -9 <pid>           # 强制终止进程
killall <name>          # 根据名称终止进程

bg                      # 将进程放到后台
fg                      # 将进程调到前台
jobs                    # 显示后台任务

nohup <command> &       # 后台运行，忽略挂断信号
```

### 进程优先级

```bash
nice -n 10 <command>    # 以较低优先级运行
renice -n 5 -p <pid>    # 调整进程优先级
```

---

## 网络命令

### 网络连接

```bash
ping <host>             # 测试网络连通性
ping -c 4 <host>        # 发送 4 个包

curl <url>              # 获取网页内容
curl -O <url>           # 下载文件
curl -I <url>           # 只获取响应头
curl -X POST <url>      # 发送 POST 请求

wget <url>              # 下载文件
wget -c <url>           # 断点续传
wget -r <url>           # 递归下载
```

### 网络信息

```bash
ifconfig                # 显示网络接口（旧）
ip addr                 # 显示网络接口（新）
ip route                # 显示路由表

netstat -tuln           # 显示监听端口
netstat -an             # 显示所有连接
ss -tuln                # 更快的 netstat 替代

lsof -i :8080           # 查看端口占用
```

### DNS 查询

```bash
nslookup <domain>       # DNS 查询
dig <domain>            # 详细 DNS 查询
host <domain>           # 简单 DNS 查询
```

### 远程连接

```bash
ssh user@host           # SSH 连接
ssh -p 2222 user@host   # 指定端口
ssh -i key.pem user@host  # 使用密钥

scp file user@host:/path  # 复制文件到远程
scp user@host:/path/file .  # 从远程复制文件
scp -r dir user@host:/path  # 复制目录

rsync -avz src/ dest/   # 同步目录
rsync -avz -e ssh src/ user@host:/dest/  # 远程同步
```

---

## 权限管理

### 文件权限

**权限表示：**
- `r` (read) = 4
- `w` (write) = 2
- `x` (execute) = 1

**示例：** `rwxr-xr--` = 754

```bash
chmod 755 <file>        # 设置权限为 rwxr-xr-x
chmod +x <file>         # 添加执行权限
chmod -w <file>         # 移除写权限
chmod u+x <file>        # 给所有者添加执行权限
chmod g-w <file>        # 移除组的写权限
chmod o=r <file>        # 设置其他人只读
chmod -R 755 <dir>      # 递归设置目录权限
```

### 所有权

```bash
chown user <file>       # 更改所有者
chown user:group <file> # 更改所有者和组
chown -R user <dir>     # 递归更改

chgrp group <file>      # 更改组
```

### sudo

```bash
sudo <command>          # 以 root 权限执行
sudo -u user <command>  # 以指定用户执行
sudo -i                 # 切换到 root shell
sudo !!                 # 以 sudo 重新执行上一条命令
```

---

## 压缩与解压

### tar

```bash
# 打包
tar -cvf archive.tar files/     # 创建 tar 包
tar -czvf archive.tar.gz files/ # 创建 gzip 压缩包
tar -cjvf archive.tar.bz2 files/  # 创建 bzip2 压缩包

# 解包
tar -xvf archive.tar            # 解压 tar 包
tar -xzvf archive.tar.gz        # 解压 gzip 包
tar -xjvf archive.tar.bz2       # 解压 bzip2 包
tar -xvf archive.tar -C /path/  # 解压到指定目录

# 查看
tar -tvf archive.tar            # 查看 tar 包内容
```

### zip/unzip

```bash
zip archive.zip file1 file2     # 创建 zip 包
zip -r archive.zip dir/         # 递归压缩目录

unzip archive.zip               # 解压 zip 包
unzip archive.zip -d /path/     # 解压到指定目录
unzip -l archive.zip            # 查看 zip 包内容
```

### gzip/gunzip

```bash
gzip file                       # 压缩文件（替换原文件）
gzip -k file                    # 压缩文件（保留原文件）
gunzip file.gz                  # 解压文件
```

---

## 搜索与查找

### find - 查找文件

```bash
find . -name "*.txt"            # 按名称查找
find . -iname "*.txt"           # 忽略大小写
find . -type f                  # 查找文件
find . -type d                  # 查找目录
find . -size +100M              # 查找大于 100M 的文件
find . -mtime -7                # 查找 7 天内修改的文件
find . -user username           # 查找指定用户的文件
find . -perm 755                # 查找指定权限的文件

# 组合操作
find . -name "*.log" -delete    # 查找并删除
find . -name "*.txt" -exec cat {} \;  # 查找并执行命令
```

### locate - 快速查找

```bash
locate <filename>               # 快速查找文件
locate -i <filename>            # 忽略大小写
updatedb                        # 更新文件数据库（需 root）
```

### which/whereis

```bash
which <command>                 # 查找命令路径
whereis <command>               # 查找命令、源码、手册路径
```

---

## Shell 技巧

### 管道与重定向

```bash
# 管道（将前一个命令的输出作为后一个命令的输入）
command1 | command2
ls -l | grep ".txt"
cat file.txt | wc -l

# 输出重定向
command > file              # 覆盖写入
command >> file             # 追加写入
command 2> error.log        # 错误输出重定向
command &> file             # 标准输出和错误都重定向
command > /dev/null 2>&1    # 丢弃所有输出

# 输入重定向
command < file              # 从文件读取输入
command << EOF              # Here Document
多行文本
EOF
```

### 命令组合

```bash
command1 && command2        # command1 成功后执行 command2
command1 || command2        # command1 失败后执行 command2
command1 ; command2         # 顺序执行（不管成败）
command1 & command2         # command1 后台执行，立即执行 command2
```

### 变量

```bash
# 定义变量
name="value"
export PATH=$PATH:/new/path

# 使用变量
echo $name
echo ${name}

# 特殊变量
$0          # 脚本名称
$1, $2      # 第 1、2 个参数
$#          # 参数个数
$@          # 所有参数
$?          # 上一条命令的退出状态
$$          # 当前进程 ID
```

### 命令替换

```bash
# 使用反引号（旧）
result=`command`

# 使用 $() （推荐）
result=$(command)
echo "Today is $(date)"
files=$(ls *.txt)
```

### 别名

```bash
# 定义别名
alias ll='ls -lah'
alias gs='git status'
alias ..='cd ..'

# 查看别名
alias

# 删除别名
unalias ll

# 永久保存（添加到 ~/.bashrc 或 ~/.zshrc）
echo "alias ll='ls -lah'" >> ~/.bashrc
source ~/.bashrc
```

### 历史命令

```bash
history                     # 显示历史命令
history 20                  # 显示最近 20 条
!100                        # 执行第 100 条历史命令
!!                          # 执行上一条命令
!$                          # 上一条命令的最后一个参数
!*                          # 上一条命令的所有参数
^old^new                    # 替换上一条命令中的文本
```

### 通配符

```bash
*               # 匹配任意字符
?               # 匹配单个字符
[abc]           # 匹配 a、b 或 c
[a-z]           # 匹配 a 到 z
[!abc]          # 不匹配 a、b、c

# 示例
ls *.txt        # 所有 txt 文件
ls file?.txt    # file1.txt, file2.txt 等
ls [abc]*.txt   # a、b、c 开头的 txt 文件
```

### 花括号展开

```bash
echo {1..10}                # 1 2 3 4 5 6 7 8 9 10
echo {a..z}                 # a b c ... z
echo file{1,2,3}.txt        # file1.txt file2.txt file3.txt
mkdir -p project/{src,test,docs}  # 创建多个目录
cp file.txt{,.bak}          # 复制为 file.txt.bak
```

---

## 实用技巧

### 批量操作

```bash
# 批量重命名
for file in *.txt; do
    mv "$file" "${file%.txt}.md"
done

# 批量转换编码
for file in *.txt; do
    iconv -f GBK -t UTF-8 "$file" > "${file}.utf8"
done

# 批量查找替换
find . -name "*.txt" -exec sed -i 's/old/new/g' {} \;
```

### 一行命令技巧

```bash
# 快速备份文件
cp file.txt{,.bak}

# 创建并进入目录
mkdir new_dir && cd new_dir

# 查看最大的 10 个文件
du -ah . | sort -rh | head -10

# 查看端口占用
lsof -i :8080 | grep LISTEN

# 统计代码行数
find . -name "*.js" | xargs wc -l

# 查找并删除空目录
find . -type d -empty -delete

# 监控日志文件
tail -f /var/log/app.log | grep ERROR
```

### 性能分析

```bash
# 测试命令执行时间
time <command>

# 查看命令详细执行过程
strace <command>

# 查看库依赖
ldd <binary>
```

---

## 常用工具

### 文本编辑器

```bash
nano <file>         # 简单易用的编辑器
vim <file>          # 强大的编辑器
vi <file>           # 经典编辑器
```

### 版本控制

```bash
git status          # 查看状态
git add .           # 添加所有修改
git commit -m "msg" # 提交
git push            # 推送
git pull            # 拉取
```

### 包管理器

```bash
# macOS (Homebrew)
brew install <package>
brew update
brew upgrade

# Ubuntu/Debian
apt-get update
apt-get install <package>

# CentOS/RHEL
yum install <package>
yum update
```

---

## 安全建议

1. **谨慎使用 `rm -rf`**：删除前确认路径
2. **避免以 root 运行**：非必要不用 sudo
3. **检查脚本来源**：不要执行不信任的脚本
4. **备份重要数据**：操作前先备份
5. **使用 `-i` 选项**：删除/覆盖时确认

---

## 学习资源

- **命令速查**：https://tldr.sh/
- **在线练习**：https://www.learnshell.org/
- **Bash 指南**：https://mywiki.wooledge.org/BashGuide
- **Linux 命令大全**：https://man.linuxde.net/

---

## 总结

掌握终端命令可以大幅提升工作效率。建议：

- 从基础命令开始，逐步深入
- 多使用 `man` 和 `--help` 查看文档
- 善用 Tab 补全和历史命令
- 学会使用管道组合命令
- 编写 Shell 脚本自动化重复任务
- 配置别名简化常用命令

记住：熟能生巧，多练习才能真正掌握！💻
