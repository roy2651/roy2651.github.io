# [![十块钱的个人博客 · roy2651.github.io](.github/blog-cover.svg)](https://roy2651.github.io/)

<p align="center">
  <a href="https://roy2651.github.io/"><strong>博客首页</strong></a> ·
  <a href="https://roy2651.github.io/archives.html">全部文章</a> ·
  <a href="https://roy2651.github.io/projects.html">个人项目</a> ·
  <a href="https://roy2651.github.io/about.html">关于我</a>
</p>

我是**十块钱**，平时写前端，也折腾电视和桌面应用。这里存着我的博客源码和开发笔记。有些例子可以直接在文章里试，比如给[日历](https://roy2651.github.io/examples/calendar.html)切换月份，或拖动鼠标看看 [Three.js 长方体](https://roy2651.github.io/threejs/first.html)的另一面。

## 从这两篇读起

### [按了右键，还要再按一次确定？](https://roy2651.github.io/articles/btv.html)

我给 B 站电视客户端 [bTV](https://github.com/roy2651/bTV) 改了个小细节。在侧栏按一下遥控器右键，就能进入视频列表。可当侧栏、栏目和视频封面同时亮着，坐在沙发上怎么知道按下确定会打开哪个视频？

[bTV 安装与遥控器指南 →](https://roy2651.github.io/projects/btv.html)

### [一场演唱会，只想收藏两首歌](https://roy2651.github.io/articles/bmuisc.html)

为了把同一个 B 站视频里的 P3 和 P8 单独放进歌单，我做了个桌面播放器 [bMuisc](https://github.com/roy2651/bMuisc)。听到 P8 的 3 分 45 秒，想看看台上发生了什么，点一下就能回到原视频的那一刻。

[拖动进度条，看看跳转链接怎么变 →](https://roy2651.github.io/articles/bmuisc.html#听到-3-分-45-秒-想看一下现场)

## 在本地运行

博客用 VitePress 和 Vue 3 搭建，开发环境为 **Node.js 22** 和 **Yarn 1.x**。

```bash
git clone https://github.com/roy2651/roy2651.github.io.git
cd roy2651.github.io
yarn install
yarn docs:dev
```

打开终端里显示的本地地址，修改 Markdown 就能看到变化。要预览正式构建的效果，先运行 `yarn docs:build`，再运行 `yarn docs:serve`。

<details>
<summary><strong>新增文章与发布</strong></summary>

在 [docs/articles](docs/articles/) 下新建 Markdown 文件，在开头填写文章信息。

```markdown
---
title: 用 Vue 3 做一个日历
date: '2026-12-30'
category: 前端
tag: Vue 3
pick: true
---

# 用 Vue 3 做一个日历
```

[归档脚本](docs/.vitepress/theme/posts.data.mjs) 会按日期收录 `docs/` 下的 `articles`、`examples`、`notes` 和 `threejs` 目录里的文章。`category` 用于分类筛选，`tag` 显示在文章旁。加上 `pick: true`，文章还会出现在首页的「往期文章」中。

推送到 `master` 后，[GitHub Actions](.github/workflows/doc.yml) 会自动构建站点，将静态文件发布到 `gh-pages` 分支。

</details>
