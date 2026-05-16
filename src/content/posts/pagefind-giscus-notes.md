---
title: "Pagefind 搜索和 Giscus 评论的接入笔记"
description: "为静态博客添加站内搜索和 GitHub Discussions 评论时，需要注意哪些配置。"
pubDate: 2026-05-16
tags: ["Pagefind", "Giscus", "搜索", "评论"]
---

静态博客没有后端，但仍然可以拥有很好用的搜索和评论。

这个站点用 Pagefind 做站内搜索，用 Giscus 把 GitHub Discussions 变成文章评论区。

## Pagefind

Pagefind 会在构建后的 HTML 里建立索引。当前构建命令是：

```bash
astro build && pagefind --site dist --output-subdir pagefind
```

搜索面板会动态加载：

```text
/RookieBlog/pagefind/pagefind.js
```

这样部署到 GitHub Pages 子路径时也能正常工作。

## Giscus

Giscus 的工作方式是把每篇文章映射到 GitHub Discussions 里的一个 discussion。它需要几个信息：

- 仓库名，比如 `Rookie5un/RookieBlog`
- 仓库 ID，也就是 `repoId`
- Discussion 分类名
- Discussion 分类 ID，也就是 `categoryId`

当前仓库还没有开启 Discussions，所以组件先处于配置就绪状态。等开启 Discussions 后，去 Giscus 官网选择仓库和分类，把生成的 `category-id` 填进 `src/lib/site.ts`。

## 小结

Pagefind 适合纯静态搜索，Giscus 适合把评论托管给 GitHub。它们都不要求自己维护数据库，对个人博客来说刚刚好。
