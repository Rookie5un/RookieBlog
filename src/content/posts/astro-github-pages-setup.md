---
title: "用 Astro 部署到 GitHub Pages 的基本路径"
description: "记录这个博客从本地项目到 GitHub Pages 自动发布的关键配置。"
pubDate: 2026-05-16
tags: ["Astro", "GitHub Pages", "部署"]
---

这个博客使用 Astro 构建，再通过 GitHub Actions 发布到 GitHub Pages。

因为仓库名是 `RookieBlog`，最终访问地址会带上仓库路径：

```text
https://rookie5un.github.io/RookieBlog/
```

所以 Astro 配置里需要同时设置 `site` 和 `base`。

```js
export default defineConfig({
  site: 'https://rookie5un.github.io',
  base: '/RookieBlog',
});
```

## 为什么要设置 base

GitHub Pages 有两种常见形式。

如果仓库叫 `username.github.io`，站点直接部署在根路径。  
如果仓库叫普通项目名，比如 `RookieBlog`，站点会部署在 `/RookieBlog/` 子路径。

没有正确设置 `base` 时，页面本身可能能打开，但 CSS、图片、搜索索引这类静态资源会找错位置。

## 自动部署

仓库里已经准备了 `.github/workflows/deploy.yml`。它会在推送到 `main` 分支后执行：

```bash
npm ci
npm run build
```

构建完成后，GitHub Actions 会把 `dist` 目录发布到 Pages。

## 本地开发

平时写文章可以这样启动：

```bash
npm run dev
```

发布前检查构建：

```bash
npm run build
npm run preview
```

Pagefind 的搜索索引会在 `npm run build` 之后生成，所以开发模式下搜索面板可能会提示还没有索引，这是正常的。
