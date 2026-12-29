---
title: 用 Tauri 和 React 做了个 B 站音乐播放器 bMuisc
date: '2026-12-29'
category: 项目
tag: Tauri
description: 用 Tauri 2、React 和 Rust 做一个 B 站桌面音乐播放器。以一场演唱会为例，看看怎么把分 P 存进歌单、连续播放，再带着进度跳回原视频。
---

<script setup>
import BmuiscJump from './BmuiscJump.vue'
</script>

# 用 Tauri 和 React 做了个 B 站音乐播放器 bMuisc

平时在 B 站听演唱会，有些 UP 主会把一整场演唱会按歌切好，一首歌一个分 P。比如我喜欢里面的第 3 首和第 8 首，点一下收藏，收藏夹里就多了一整场演唱会。下次想听那两首，还得再找一遍。

所以我做了个桌面播放器，叫 [bMuisc](https://github.com/roy2651/bMuisc)。把视频链接或者 BV 号粘贴进去，点「解析」，勾选 P3 和 P8，建一个叫「演唱会现场」的歌单。以后打开歌单，就可以直接听这两首了。

[![bMuisc 正在播放页，左边是音乐库和歌单，右边是播放队列，底部是进度条](/bmuisc/now-playing.jpg)](/bmuisc/now-playing.jpg)

*这是项目里 v0.4.0 的界面截图，用的是演示数据。下面的代码以 [v0.5.5](https://github.com/roy2651/bMuisc/tree/94e252a95c273bb4f383f24428140ccb5ced8d9f) 为准。*

还有个需求，听到 P8 的 **3 分 45 秒**，现场突然一阵欢呼，想看看台上发生了什么。这个时候点一下「看视频」，怎么让浏览器直接打开 P8，还能带上刚才听到的位置？

## 一个 BV 号，怎么存两首歌

前面博客里写的例子大多用 Vue，这次桌面端用了 `Tauri 2`，界面用 `React + TypeScript`，播放状态和歌单用 `Zustand` 管理。解析视频信息和获取音轨这部分交给 Rust 来做。

同一个视频下面的分 P 共用一个 BV 号，每个分 P 又有自己的内容编号 `cid`。假设我们只选了 P3 和 P8，解析出来的数据简化一下，大概是这样。

```ts
const pages = [
  { page: 3, cid: 1003, part: '第三首歌' },
  { page: 8, cid: 1008, part: '第八首歌' },
]
```

如果直接拿 BV 号去重，存完第 3 首，第 8 首就加不进去了。所以在 [store.ts](https://github.com/roy2651/bMuisc/blob/94e252a95c273bb4f383f24428140ccb5ced8d9f/src/store.ts#L55) 里，我用 `bvid` 和 `cid` 拼了一个 key。

```ts
export const keyOf = (t: { bvid: string; cid: number }): TrackKey =>
  `${t.bvid}:${t.cid}`
```

这样 P3 和 P8 都能存进去，再添加一次 P8 也只会有一条记录。歌单里存的是这个 key，同一首歌放到「演唱会现场」和「我的喜欢」里，曲目信息在音乐库里存一份就够了。

这里还有个容易忽略的地方。既然有了 `cid`，为什么还要把 `page` 存下来？上面的例子里，**取音轨要用 1008，回到网页要用 8**。后面拼链接的时候就用到了。

## 存进歌单，要马上切歌吗

比如现在正在听 P3，队列里依次是 P3、P5、P8。拿同一个队列试一下下面四种操作，每次都从 P3 开始。

| 对 P8 的操作 | 操作后的队列 | 正在听 |
| --- | --- | --- |
| 保存到另一个歌单 | P3、P5、P8 | P3 |
| 加入播放队列 | P3、P5、P8 | P3 |
| 下一首播放 | P3、P8、P5 | P3 |
| 解析时勾选「添加后立即播放」 | P3、P5、P8 | P8 |

这也是为什么解析弹窗里要单独放一个「添加后立即播放」的勾选框。平时一边听歌一边整理歌单，如果每保存一首就切一次歌，估计一首都听不完。

## 音频地址过期了怎么办

最简单的做法就是解析完把音频地址存起来，下次直接赋值给 `audio.src`。问题是 B 站返回的媒体地址有有效期，今天能播的地址，明天再拿出来就不一定能用了。

所以本地用 `localStorage` 记住曲目信息、队列和播放进度。第二天打开应用，等你点了播放，再用 `bvid` 和 `cid` 获取音轨。下面是 [engine.ts](https://github.com/roy2651/bMuisc/blob/94e252a95c273bb4f383f24428140ccb5ced8d9f/src/engine.ts#L211-L264) 里常规加载的几行代码，省略了部分状态处理。

```ts
const my = ++token
const info = await resolveStreams(bvid, cid)
if (my !== token) return true

const best = info.audio[0]
if (!best) throw new Error('没有可用音轨')

audio.src = `http://127.0.0.1:${port}/audio/${best.key}`
return await startPlayback(my)
```

看到 `127.0.0.1` 可能会觉得奇怪，听 B 站的歌，怎么请求发到自己电脑上了？这里用 Rust 起了一个本地代理。Rust 把这次解析到的独立音轨地址登记好，返回一个临时的 `key`。前端的 `audio` 元素拿着它去请求代理，代理再去取音频。歌单里存的还是前面的 `bvid:cid`。

这里为什么要判断 `my !== token`？假如我刚点了 P3，网络有点慢，又点了 P8，结果 P3 的请求最后才回来。每次加载都会给 `token` 加一，P3 发现自己的编号已经对不上了，就直接返回，免得把刚开始播放的 P8 又换回去。

那每次切歌都要等一次请求吗？这里用了两个 `audio` 元素。比如顺序播放 P3、P8，P3 开始播放以后，另一个元素就可以提前加载 P8。切歌时如果预取的曲目对得上、没过期也没报错，就直接换过来用。临时改了主意想听别的歌，再走上面的加载流程。

## 听到 3 分 45 秒，想看一下现场

回到开头的问题。P8 对应的是 `p=8`，3 分 45 秒换算一下就是 `3 × 60 + 45 = 225` 秒，所以原视频地址后面加上 `?p=8&t=225` 就可以了。

下面这个小例子可以试一下。把进度拖到第 4 秒，再往后拖一秒，看看地址有什么变化。

<BmuiscJump />

在 [videoJump.ts](https://github.com/roy2651/bMuisc/blob/94e252a95c273bb4f383f24428140ccb5ced8d9f/src/videoJump.ts) 里，P1 是默认页，可以省略 `p`。当前曲目听了不到 5 秒，就从头看。还有一种情况，我听着 P8，却从列表菜单打开了 P3，这时候只能带上 `p=3`，总不能把 P8 的进度也带过去。

链接拼好了，先暂停音乐还是先打开浏览器？如果先暂停，万一浏览器没打开，歌也停了。所以这里先调 `openUrl`，调用成功后再决定要不要暂停。

```ts
const s = usePlayer.getState()
const intentSeq = s.intentSeq
try {
  await openUrl(videoUrl(item, position))
} catch {
  s.notify('打开浏览器失败，请重试')
  return
}

const after = usePlayer.getState()
if (after.currentId && after.intentSeq === intentSeq) after.pause()
```

为什么还要再取一次播放状态？假设点完「看视频」，浏览器还没响应，我又手动切了一首歌。这时 `intentSeq` 已经变了，刚才那个打开浏览器的操作就不能再把新歌暂停了。

## 跑起来试试

想直接听歌，可以去 [GitHub Releases](https://github.com/roy2651/bMuisc/releases/latest) 下载 Windows 或 macOS 安装包。普通公开视频可以直接添加。已经在 B 站收藏了很多歌的话，也可以扫码登录，选一个收藏夹导入成本地歌单。

想自己跑一下代码，先装好 Node.js 18+、Rust 1.88+ 和对应系统的 [Tauri 开发依赖](https://v2.tauri.app/start/prerequisites/)，然后执行下面几条命令。

```bash
git clone https://github.com/roy2651/bMuisc.git
cd bMuisc
npm install
npm run app:dev
```

记得用 `npm run app:dev`。单独跑 `npm run dev` 可以看到前端页面，点「解析」要用到的 Rust 服务却没有启动。

如果只想试试上面几个场景，在项目目录里还可以直接跑这两条命令。脚本模拟了音频播放、网络请求和打开浏览器的过程，不用登录 B 站。

```bash
node scripts/verify-queue.cjs
node scripts/verify-jump.cjs
```
