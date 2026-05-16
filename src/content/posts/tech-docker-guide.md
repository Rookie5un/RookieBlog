---
title: "Docker 使用教程"
description: "系统整理 Docker 的安装验证、核心概念、常用命令、Dockerfile、数据卷、网络和 Docker Compose。"
pubDate: 2026-05-17
tags: ["技术栈","Docker","容器"]
---
## 目录
- [Docker 简介](#docker-简介)
- [安装与验证](#安装与验证)
- [核心概念](#核心概念)
- [常用命令](#常用命令)
- [Dockerfile](#dockerfile)
- [数据卷](#数据卷)
- [网络](#网络)
- [Docker Compose](#docker-compose)
- [镜像管理与清理](#镜像管理与清理)
- [最佳实践](#最佳实践)
- [常见问题](#常见问题)

---

## Docker 简介

Docker 是一个容器化平台，用于把应用程序及其依赖环境打包到一个可运行的容器中。

简单理解：Docker 可以把“代码 + 运行环境 + 依赖库 + 配置”一起打包，让应用在不同电脑、服务器、云平台上都能以相同方式运行。

### Docker 的作用

**1. 保证环境一致**

开发、测试、生产环境使用同一套镜像，减少“我电脑上可以运行，服务器上不行”的问题。

**2. 快速部署应用**

应用打包成镜像后，可以在任何安装 Docker 的机器上快速启动。

**3. 隔离运行环境**

每个容器有独立的文件系统、进程空间和网络配置，多个服务之间互不干扰。

**4. 方便迁移和扩展**

镜像可以推送到镜像仓库，在其他机器拉取后直接运行，适合云服务器和自动化部署。

**5. 简化依赖安装**

例如 MySQL、Redis、Nginx 等服务，可以用一条命令启动，不需要手动安装复杂依赖。

### Docker 适合的场景

- 本地快速搭建数据库、中间件、开发环境
- Web 项目部署
- 微服务开发与测试
- 持续集成和持续部署
- 保持团队开发环境一致

---

## 安装与验证

### macOS

推荐安装 Docker Desktop：

```bash
# 使用 Homebrew 安装 Docker Desktop
brew install --cask docker
```

安装后打开 Docker Desktop，等待 Docker 服务启动。

### Windows

推荐安装 Docker Desktop：

```text
https://www.docker.com/products/docker-desktop/
```

安装时通常需要启用 WSL2。

### Linux (Ubuntu/Debian)

```bash
# 更新软件源
sudo apt-get update

# 安装 Docker
sudo apt-get install docker.io docker-compose-plugin

# 启动 Docker 服务
sudo systemctl start docker

# 设置开机自启
sudo systemctl enable docker
```

如果希望普通用户直接运行 Docker 命令：

```bash
# 将当前用户加入 docker 用户组
sudo usermod -aG docker $USER

# 重新登录终端后生效
```

### 验证安装

```bash
# 查看 Docker 版本
docker --version

# 查看 Docker 详细信息
docker info

# 运行测试容器
docker run hello-world
```

---

## 核心概念

### 镜像 (Image)

镜像是一个只读模板，包含应用运行需要的代码、依赖、配置和系统环境。

例如：

```bash
nginx:latest
mysql:8
redis:7
node:20
python:3.12
```

### 容器 (Container)

容器是镜像运行起来后的实例。

镜像和容器的关系类似：

- 镜像：类、模板、安装包
- 容器：对象、实例、运行中的程序

一个镜像可以创建多个容器。

### 仓库 (Registry)

镜像仓库用于存储和分发 Docker 镜像。

常见仓库：

- Docker Hub
- GitHub Container Registry
- 阿里云镜像仓库
- 私有镜像仓库

### Dockerfile

Dockerfile 是构建镜像的配置文件，里面写明镜像如何一步步生成。

### 数据卷 (Volume)

容器默认是临时环境，容器删除后内部数据也可能丢失。数据卷用于持久化保存数据。

### 网络 (Network)

Docker 网络用于容器之间通信，也用于把容器端口映射到宿主机。

---

## 常用命令

### 镜像命令

```bash
# 拉取镜像
docker pull <image>
docker pull nginx
docker pull mysql:8

# 查看本地镜像
docker images

# 删除镜像
docker rmi <image>
docker rmi nginx

# 查看镜像构建历史
docker history <image>

# 搜索镜像
docker search <keyword>
docker search redis
```

### 容器命令

```bash
# 运行容器
docker run <image>

# 后台运行容器
docker run -d <image>

# 指定容器名称
docker run --name <container-name> <image>

# 端口映射：宿主机端口:容器端口
docker run -p 8080:80 nginx

# 查看正在运行的容器
docker ps

# 查看所有容器
docker ps -a

# 停止容器
docker stop <container>

# 启动已停止的容器
docker start <container>

# 重启容器
docker restart <container>

# 删除容器
docker rm <container>

# 强制删除正在运行的容器
docker rm -f <container>
```

### 查看日志和进入容器

```bash
# 查看容器日志
docker logs <container>

# 实时查看日志
docker logs -f <container>

# 查看最后 100 行日志
docker logs --tail 100 <container>

# 进入正在运行的容器
docker exec -it <container> bash

# 如果容器没有 bash，可以使用 sh
docker exec -it <container> sh
```

### 容器状态和资源

```bash
# 查看容器资源占用
docker stats

# 查看容器详细信息
docker inspect <container>

# 查看容器内部进程
docker top <container>
```

### 常用运行参数

```bash
# 后台运行并指定名称
docker run -d --name my-nginx nginx

# 端口映射
docker run -d --name web -p 8080:80 nginx

# 设置环境变量
docker run -e MYSQL_ROOT_PASSWORD=123456 mysql:8

# 挂载数据卷
docker run -v my-data:/data redis

# 容器退出后自动删除
docker run --rm hello-world

# 设置容器自动重启
docker run -d --restart unless-stopped nginx
```

### 示例：运行 Nginx

```bash
# 启动 Nginx 容器
docker run -d --name my-nginx -p 8080:80 nginx

# 浏览器访问
http://localhost:8080

# 查看容器
docker ps

# 停止容器
docker stop my-nginx

# 删除容器
docker rm my-nginx
```

### 示例：运行 MySQL

```bash
# 启动 MySQL 容器
docker run -d \
  --name mysql8 \
  -p 3306:3306 \
  -e MYSQL_ROOT_PASSWORD=123456 \
  -v mysql-data:/var/lib/mysql \
  mysql:8

# 查看日志
docker logs -f mysql8

# 进入 MySQL 容器
docker exec -it mysql8 bash

# 在容器中连接 MySQL
mysql -uroot -p
```

---

## Dockerfile

Dockerfile 用于定义镜像的构建过程。

### 常用指令

```dockerfile
# 指定基础镜像
FROM node:20

# 设置工作目录
WORKDIR /app

# 复制文件到镜像中
COPY package*.json ./

# 执行命令
RUN npm install

# 复制项目代码
COPY . .

# 暴露端口
EXPOSE 3000

# 容器启动时执行的命令
CMD ["npm", "start"]
```

### 常用 Dockerfile 指令说明

- `FROM`：指定基础镜像
- `WORKDIR`：设置容器内工作目录
- `COPY`：复制文件到镜像
- `RUN`：构建镜像时执行命令
- `EXPOSE`：声明容器内部服务端口
- `ENV`：设置环境变量
- `CMD`：容器启动时默认执行命令
- `ENTRYPOINT`：容器启动入口命令

### 构建和运行镜像

```bash
# 构建镜像
docker build -t my-node-app .

# 查看镜像
docker images

# 运行镜像
docker run -d --name node-app -p 3000:3000 my-node-app

# 查看日志
docker logs -f node-app
```

### .dockerignore

`.dockerignore` 用于排除不需要复制到镜像中的文件，类似 `.gitignore`。

```text
node_modules
npm-debug.log
.git
.env
dist
build
.DS_Store
```

---

## 数据卷

### 为什么需要数据卷

容器可以随时删除和重建，如果数据只保存在容器内部，删除容器后数据可能丢失。

数据卷可以把数据保存到宿主机或 Docker 管理的存储位置。

### Volume 挂载

```bash
# 创建数据卷
docker volume create my-data

# 查看数据卷
docker volume ls

# 查看数据卷详情
docker volume inspect my-data

# 使用数据卷
docker run -d --name redis \
  -v my-data:/data \
  redis

# 删除数据卷
docker volume rm my-data
```

### 目录挂载

```bash
# 将当前目录挂载到容器 /app
docker run -it --rm \
  -v $(pwd):/app \
  -w /app \
  node:20 bash
```

### Volume 和目录挂载的区别

- `volume`：由 Docker 管理，适合数据库、持久化数据
- `bind mount`：直接挂载宿主机目录，适合开发时同步代码

---

## 网络

### 端口映射

容器内部端口默认不能直接从宿主机访问，需要使用 `-p` 映射端口。

```bash
# 宿主机 8080 端口映射到容器 80 端口
docker run -d --name web -p 8080:80 nginx
```

访问：

```text
http://localhost:8080
```

### Docker 网络命令

```bash
# 查看网络
docker network ls

# 创建网络
docker network create my-network

# 查看网络详情
docker network inspect my-network

# 删除网络
docker network rm my-network
```

### 容器之间通信

同一个自定义网络中的容器可以通过容器名互相访问。

```bash
# 创建网络
docker network create app-net

# 启动 Redis
docker run -d --name redis --network app-net redis

# 启动应用容器，并加入同一网络
docker run -d --name app --network app-net my-app
```

在 `app` 容器中可以通过 `redis:6379` 访问 Redis。

---

## Docker Compose

Docker Compose 用于用一个 YAML 文件管理多个容器。

适合场景：

- 一个项目同时需要 Web、MySQL、Redis
- 本地开发环境一键启动
- 多容器服务统一管理

### docker-compose.yml 示例

```yaml
services:
  web:
    image: nginx
    container_name: demo-nginx
    ports:
      - "8080:80"
    volumes:
      - ./html:/usr/share/nginx/html
    restart: unless-stopped

  redis:
    image: redis:7
    container_name: demo-redis
    restart: unless-stopped
```

### Compose 常用命令

```bash
# 启动服务
docker compose up

# 后台启动服务
docker compose up -d

# 停止并删除容器、网络
docker compose down

# 查看服务状态
docker compose ps

# 查看日志
docker compose logs

# 实时查看日志
docker compose logs -f

# 重新构建镜像并启动
docker compose up -d --build

# 停止服务但不删除容器
docker compose stop

# 启动已停止的服务
docker compose start
```

### Compose + MySQL 示例

```yaml
services:
  mysql:
    image: mysql:8
    container_name: mysql8
    ports:
      - "3306:3306"
    environment:
      MYSQL_ROOT_PASSWORD: 123456
      MYSQL_DATABASE: demo
    volumes:
      - mysql-data:/var/lib/mysql
    restart: unless-stopped

volumes:
  mysql-data:
```

启动：

```bash
docker compose up -d
```

停止并删除：

```bash
docker compose down
```

如果要同时删除数据卷，才使用：

```bash
# 危险：会删除 Compose 创建的数据卷，数据库数据可能丢失
docker compose down -v
```

---

## 镜像管理与清理

### 查看空间占用

```bash
# 查看 Docker 磁盘占用
docker system df

# 查看详细占用
docker system df -v
```

### 清理不用的资源

```bash
# 删除停止的容器、无用网络、悬空镜像、构建缓存
docker system prune

# 删除所有未使用镜像
docker image prune -a

# 删除未使用数据卷
docker volume prune
```

注意：

```bash
# 危险：会清理更多未使用资源，执行前确认没有重要数据
docker system prune -a --volumes
```

---

## 最佳实践

### 镜像使用建议

1. **优先使用官方镜像**：例如 `nginx`、`mysql`、`redis`。
2. **指定明确版本**：生产环境避免直接使用 `latest`。
3. **减少镜像层数**：合并相关 `RUN` 命令。
4. **使用 `.dockerignore`**：避免把无关文件复制进镜像。
5. **不要把密码写进镜像**：敏感信息使用环境变量或密钥管理。

### 容器运行建议

1. **给容器命名**：方便管理和查看日志。
2. **重要数据使用 volume**：数据库数据不要只放在容器内部。
3. **配置重启策略**：服务类容器建议使用 `--restart unless-stopped`。
4. **日志定期查看和清理**：避免日志过大占满磁盘。
5. **容器职责单一**：一个容器通常只运行一个主要服务。

### Dockerfile 建议

```dockerfile
# 使用明确版本，而不是 latest
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

### 生产环境注意事项

- 不要在生产环境随意执行 `docker system prune -a --volumes`
- 数据库必须挂载数据卷或外部存储
- 不要把 `.env`、密钥、证书打包进镜像
- 对外暴露端口前确认安全组和防火墙配置
- 使用固定镜像版本，避免升级时出现不可控变化

---

## 常见问题

### 1. 端口被占用怎么办？

报错类似：

```text
Bind for 0.0.0.0:8080 failed: port is already allocated
```

解决方法：

```bash
# 查看占用端口的进程（macOS/Linux）
lsof -i :8080

# 换一个宿主机端口
docker run -d -p 8081:80 nginx
```

### 2. 容器启动后马上退出怎么办？

查看容器状态和日志：

```bash
docker ps -a
docker logs <container>
```

常见原因：

- 启动命令执行失败
- 配置文件错误
- 环境变量缺失
- 程序启动后立即结束

### 3. 如何进入容器排查问题？

```bash
# 优先尝试 bash
docker exec -it <container> bash

# 如果没有 bash，使用 sh
docker exec -it <container> sh
```

### 4. 删除容器会删除镜像吗？

不会。

- `docker rm <container>`：删除容器
- `docker rmi <image>`：删除镜像

### 5. 删除容器会删除数据吗？

如果数据只保存在容器内部，删除容器后数据会丢失。

如果使用了 volume，数据通常还在：

```bash
docker volume ls
```

### 6. 镜像太大怎么办？

可以考虑：

- 使用更小的基础镜像，例如 `alpine`
- 使用 `.dockerignore`
- 删除构建时产生的临时文件
- 使用多阶段构建

示例：

```dockerfile
FROM node:20-alpine
```

### 7. `docker compose` 和 `docker-compose` 有什么区别？

- `docker compose`：新版 Compose，作为 Docker CLI 插件使用
- `docker-compose`：旧版独立命令

现在优先使用：

```bash
docker compose up -d
```

### 8. 如何查看容器 IP？

```bash
docker inspect <container>
```

也可以过滤输出：

```bash
docker inspect -f '{{range.NetworkSettings.Networks}}{{.IPAddress}}{{end}}' <container>
```

### 9. 如何复制容器内文件到宿主机？

```bash
# 从容器复制到宿主机
docker cp <container>:/path/in/container ./local-path

# 从宿主机复制到容器
docker cp ./local-file <container>:/path/in/container
```

### 10. 如何完全删除一个测试容器和镜像？

```bash
# 停止容器
docker stop my-container

# 删除容器
docker rm my-container

# 删除镜像
docker rmi my-image
```

如果容器还在运行，可以强制删除：

```bash
# 谨慎使用：会直接停止并删除容器
docker rm -f my-container
```
