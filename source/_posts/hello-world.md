---
title: 你好，世界！
date: 2026-12-27 11:13:35
description: black报使用 Hexo 搭建。这篇入门指南介绍如何新建文章、在本地预览并发布到 GitHub Pages。
categories: 
  - 其他
tags: 
  - "author:Black-Pap"
  - "time:2026-12"
---
欢迎来到 black报！本站使用 [Hexo](https://hexo.io/zh-cn/) 搭建。下面从新建一篇文章开始，介绍本站的发布流程。
## 注意
如果你不是管理用户，若想要在本站发布文章，请[联系编辑部](https://black-pap.github.io/contact/)。
## 新建文章

在项目根目录运行：

```bash
npx hexo new "我的第一篇文章"
```

打开 `source/_posts/` 下新生成的 Markdown 文件，填写标题、分类和标签，再写下正文。更多用法见 [Hexo 写作指南](https://hexo.io/zh-cn/docs/writing.html)。

## 本地预览

```bash
npm run server
```

在浏览器中打开 `http://localhost:4000/` 查看效果。修改文章并保存后，刷新页面即可看到更新。

## 生成静态页面

```bash
npm run build
```

Hexo 会把生成的页面和静态资源放在 `public/` 目录中。

## 发布到 GitHub Pages

把文章推送到仓库的默认分支后，GitHub Actions 会自动构建并发布网站。可以在[工作流记录](https://github.com/black-pap/black-pap.github.io/actions)中查看发布进度，无需提交 `public/` 目录。
