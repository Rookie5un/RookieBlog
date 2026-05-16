---
title: "Git 使用教程"
description: "系统整理 Git 的安装配置、基础概念、常用命令、分支管理、远程仓库和进阶操作。"
pubDate: 2026-05-17
tags: ["技术栈","Git","版本控制"]
---
## 目录
- [Git 简介](#git-简介)
- [安装与配置](#安装与配置)
- [基础概念](#基础概念)
- [常用命令](#常用命令)
- [分支管理](#分支管理)
- [远程仓库](#远程仓库)
- [进阶操作](#进阶操作)
- [最佳实践](#最佳实践)
- [常见问题](#常见问题)

---

## Git 简介

Git 是一个分布式版本控制系统，用于跟踪文件的变化，协调多人协作开发。

**核心特点：**
- 分布式架构：每个开发者都有完整的代码仓库
- 快速高效：本地操作，速度快
- 分支管理：轻量级分支，方便并行开发
- 数据完整性：使用 SHA-1 哈希保证数据完整

---

## 安装与配置

### 安装 Git

**macOS:**
```bash
brew install git
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install git
```

**Windows:**
下载安装包：https://git-scm.com/download/win

### 基础配置

```bash
# 配置用户名和邮箱（必须）
git config --global user.name "你的名字"
git config --global user.email "your.email@example.com"

# 配置默认编辑器
git config --global core.editor "vim"

# 配置默认分支名称
git config --global init.defaultBranch main

# 查看配置
git config --list
```

---

## 基础概念

### 三个工作区域

1. **工作区 (Working Directory)**：你实际编辑文件的地方
2. **暂存区 (Staging Area/Index)**：临时存放即将提交的修改
3. **版本库 (Repository)**：存储所有提交历史的地方

### 文件状态

- **未跟踪 (Untracked)**：新文件，Git 还未管理
- **已修改 (Modified)**：文件已修改但未暂存
- **已暂存 (Staged)**：文件已添加到暂存区
- **已提交 (Committed)**：文件已保存到版本库

---

## 常用命令

### 创建仓库

```bash
# 初始化新仓库
git init

# 克隆远程仓库
git clone <url>
git clone https://github.com/user/repo.git
```

### 查看状态

```bash
# 查看工作区状态
git status

# 查看简洁状态
git status -s

# 查看提交历史
git log
git log --oneline          # 单行显示
git log --graph            # 图形化显示分支
git log --all --decorate   # 显示所有分支
```

### 添加和提交

```bash
# 添加文件到暂存区
git add <file>             # 添加指定文件
git add .                  # 添加所有修改
git add *.js               # 添加所有 js 文件

# 提交到版本库
git commit -m "提交说明"
git commit -am "提交说明"  # 跳过暂存区，直接提交已跟踪文件

# 修改最后一次提交
git commit --amend
```

### 查看差异

```bash
# 查看工作区与暂存区的差异
git diff

# 查看暂存区与版本库的差异
git diff --staged
git diff --cached

# 查看两个提交之间的差异
git diff <commit1> <commit2>
```

### 撤销操作

```bash
# 撤销工作区的修改
git checkout -- <file>
git restore <file>         # 新版本推荐

# 撤销暂存区的修改（保留工作区修改）
git reset HEAD <file>
git restore --staged <file>  # 新版本推荐

# 回退到指定提交
git reset --soft <commit>   # 保留暂存区和工作区
git reset --mixed <commit>  # 保留工作区（默认）
git reset --hard <commit>   # 丢弃所有修改（危险）

# 创建新提交来撤销指定提交
git revert <commit>
```

### 删除和移动

```bash
# 删除文件
git rm <file>              # 删除文件并暂存
git rm --cached <file>     # 仅从 Git 中删除，保留本地文件

# 移动/重命名文件
git mv <old> <new>
```

---

## 分支管理

### 基本操作

```bash
# 查看分支
git branch                 # 查看本地分支
git branch -r              # 查看远程分支
git branch -a              # 查看所有分支

# 创建分支
git branch <branch-name>

# 切换分支
git checkout <branch-name>
git switch <branch-name>   # 新版本推荐

# 创建并切换分支
git checkout -b <branch-name>
git switch -c <branch-name>

# 删除分支
git branch -d <branch-name>   # 安全删除
git branch -D <branch-name>   # 强制删除
```

### 合并分支

```bash
# 合并指定分支到当前分支
git merge <branch-name>

# 取消合并
git merge --abort

# 使用 rebase 合并（变基）
git rebase <branch-name>
git rebase --continue      # 解决冲突后继续
git rebase --abort         # 取消 rebase
```

### 解决冲突

当合并出现冲突时：

1. 查看冲突文件：`git status`
2. 手动编辑冲突文件，删除冲突标记
3. 添加解决后的文件：`git add <file>`
4. 完成合并：`git commit`

---

## 远程仓库

### 基本操作

```bash
# 查看远程仓库
git remote
git remote -v              # 显示详细信息

# 添加远程仓库
git remote add origin <url>

# 删除远程仓库
git remote remove <name>

# 重命名远程仓库
git remote rename <old> <new>
```

### 推送和拉取

```bash
# 推送到远程仓库
git push origin <branch>
git push -u origin main    # 首次推送并设置上游分支
git push --all             # 推送所有分支
git push --tags            # 推送所有标签

# 从远程仓库拉取
git pull origin <branch>   # fetch + merge
git pull --rebase          # fetch + rebase

# 仅获取远程更新（不合并）
git fetch origin
```

### 跟踪分支

```bash
# 设置上游分支
git branch --set-upstream-to=origin/<branch>

# 查看跟踪关系
git branch -vv

# 删除远程分支
git push origin --delete <branch>
```

---

## 进阶操作

### 标签管理

```bash
# 创建标签
git tag v1.0.0             # 轻量标签
git tag -a v1.0.0 -m "版本 1.0.0"  # 附注标签

# 查看标签
git tag
git show v1.0.0

# 推送标签
git push origin v1.0.0
git push origin --tags

# 删除标签
git tag -d v1.0.0          # 删除本地标签
git push origin :refs/tags/v1.0.0  # 删除远程标签
```

### 储藏 (Stash)

```bash
# 储藏当前修改
git stash
git stash save "描述信息"

# 查看储藏列表
git stash list

# 应用储藏
git stash apply            # 应用最新储藏
git stash apply stash@{0}  # 应用指定储藏
git stash pop              # 应用并删除最新储藏

# 删除储藏
git stash drop stash@{0}
git stash clear            # 删除所有储藏
```

### Cherry-pick

```bash
# 将指定提交应用到当前分支
git cherry-pick <commit>

# 应用多个提交
git cherry-pick <commit1> <commit2>

# 应用提交范围
git cherry-pick <commit1>..<commit2>
```

### 子模块

```bash
# 添加子模块
git submodule add <url> <path>

# 初始化子模块
git submodule init
git submodule update

# 克隆包含子模块的仓库
git clone --recursive <url>

# 更新子模块
git submodule update --remote
```

---

## 最佳实践

### 提交规范

**提交信息格式：**
```
<type>(<scope>): <subject>

<body>

<footer>
```

**常用 type：**
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 重构
- `test`: 测试相关
- `chore`: 构建/工具相关

**示例：**
```bash
git commit -m "feat(auth): 添加用户登录功能"
git commit -m "fix(api): 修复数据获取失败的问题"
```

### 分支策略

**Git Flow 模型：**
- `main/master`: 生产环境分支
- `develop`: 开发分支
- `feature/*`: 功能分支
- `release/*`: 发布分支
- `hotfix/*`: 紧急修复分支

**工作流程：**
1. 从 `develop` 创建 `feature` 分支开发新功能
2. 完成后合并回 `develop`
3. 准备发布时创建 `release` 分支
4. 测试通过后合并到 `main` 和 `develop`
5. 紧急修复从 `main` 创建 `hotfix` 分支

### .gitignore 配置

```text
# 依赖目录
node_modules/
vendor/

# 构建产物
dist/
build/
*.o
*.exe

# 日志文件
*.log
logs/

# 环境配置
.env
.env.local

# IDE 配置
.vscode/
.idea/
*.swp

# 操作系统文件
.DS_Store
Thumbs.db
```

### 安全建议

1. **不要提交敏感信息**：密码、密钥、token 等
2. **使用 SSH 密钥**：避免每次输入密码
3. **定期备份**：推送到远程仓库
4. **谨慎使用 force push**：可能覆盖他人的提交
5. **保护重要分支**：在 GitHub/GitLab 设置分支保护

---

## 常见问题

### 1. 如何撤销已推送的提交？

```bash
# 方法一：使用 revert（推荐）
git revert <commit>
git push origin <branch>

# 方法二：使用 reset + force push（危险）
git reset --hard <commit>
git push -f origin <branch>
```

### 2. 如何合并多个提交？

```bash
# 使用交互式 rebase
git rebase -i HEAD~3  # 合并最近 3 个提交

# 在编辑器中将 pick 改为 squash 或 fixup
```

### 3. 如何修改历史提交信息？

```bash
# 修改最后一次提交
git commit --amend

# 修改更早的提交
git rebase -i <commit>^
# 将要修改的提交标记为 edit
```

### 4. 如何找回删除的提交？

```bash
# 查看所有操作记录
git reflog

# 恢复到指定提交
git reset --hard <commit>
```

### 5. 如何清理本地分支？

```bash
# 删除已合并的本地分支
git branch --merged | grep -v "\*" | xargs -n 1 git branch -d

# 清理远程已删除的分支引用
git fetch --prune
```

### 6. 大文件处理

```bash
# 使用 Git LFS（Large File Storage）
git lfs install
git lfs track "*.psd"
git add .gitattributes
```

---

## 常用别名配置

在 `~/.gitconfig` 中添加：

```ini
[alias]
    st = status
    co = checkout
    br = branch
    ci = commit
    unstage = reset HEAD --
    last = log -1 HEAD
    lg = log --graph --oneline --decorate --all
    amend = commit --amend --no-edit
```

使用：
```bash
git st      # 等同于 git status
git lg      # 图形化查看日志
```

---

## 学习资源

- **官方文档**：https://git-scm.com/doc
- **Pro Git 书籍**：https://git-scm.com/book/zh/v2
- **可视化学习**：https://learngitbranching.js.org/
- **Git 速查表**：https://training.github.com/downloads/zh_CN/github-git-cheat-sheet/

---
