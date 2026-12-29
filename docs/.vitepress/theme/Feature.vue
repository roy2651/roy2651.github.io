<script setup>
import { withBase } from 'vitepress'
import BlogIcon from './BlogIcon.vue'
import { data as posts } from './posts.data.mjs'

defineProps({ project: Boolean })
const story = posts.find(post => post.url === '/articles/bmuisc.html')
</script>

<template>
  <section class="feature" aria-label="bMuisc 开发笔记">
    <div class="feature-copy">
      <template v-if="project">
        <div class="byline">Tauri · React · Rust</div>
        <h2>bMuisc</h2>
        <p>把 B 站里的演唱会、翻唱和现场演出放进自己的歌单。可以只选其中几个分 P 连着听，想看画面时再带着进度跳回原视频。</p>
      </template>
      <template v-else>
        <div class="byline">{{ story === posts[0] ? '最新文章' : '项目精选' }}
          <time :datetime="story.date">{{ story.date.replaceAll('-', '.') }}</time>
        </div>
        <h1>我用 Tauri 和 React<br>做了个 <span>B 站音乐播放器<svg viewBox="0 0 200 15" preserveAspectRatio="none" aria-hidden="true"><path d="M0 7Q88 -2 197 3L200 10Q99 7 2 15Z" /></svg></span></h1>
        <p>喜欢一场演唱会里的两首歌，怎么只收藏这两首？从分 P 到播放队列，聊聊我是怎么做 bMuisc 的。</p>
      </template>
      <div class="feature-links">
        <a class="read" :href="withBase(story.url)">{{ project ? '开发笔记' : '读这篇文章' }} <BlogIcon name="arrow" /></a>
        <template v-if="project">
          <a href="https://github.com/roy2651/bMuisc" target="_blank" rel="noopener noreferrer">源代码 ↗</a>
          <a href="https://github.com/roy2651/bMuisc/releases/latest" target="_blank" rel="noopener noreferrer">下载 ↗</a>
        </template>
      </div>
    </div>
    <a class="cover" :href="withBase(story.url)" aria-label="阅读 bMuisc 开发笔记">
      <span class="disc"></span>
      <img :src="withBase('/bmuisc/now-playing.jpg')" alt="bMuisc 正在播放界面" width="1440" height="900" fetchpriority="high">
      <svg class="spark" viewBox="0 0 54 58" aria-hidden="true">
        <path d="M26 2Q31 24 51 28Q30 32 27 55Q21 32 3 29Q21 25 26 2Z" fill="#ffce3d" stroke="#282239" stroke-width="2.5" stroke-linejoin="round" />
      </svg>
      <svg class="wave" viewBox="0 0 112 46" aria-hidden="true">
        <path d="M3 22L10 22 16 12 20 34 25 4 31 42 38 14 42 33 47 20 54 21 59 10 64 34 70 5 75 40 82 14 87 27 92 19 97 23 108 23" fill="none" stroke="#ffcf43" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </a>
  </section>
</template>

<style scoped>
.feature {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.09fr);
  align-items: center;
  gap: 5%;
  padding: clamp(24px, 3.6vw, 44px) 0;
}
h1, h2 {
  margin: 11px 0 12px;
  font-size: clamp(25px, 3.75vw, 40px);
  line-height: 1.32;
  letter-spacing: -.035em;
  font-weight: 800;
}
h1 span { display: inline-block; position: relative; isolation: isolate; }
h1 svg {
  position: absolute;
  left: 0;
  bottom: -4%;
  width: 101%;
  height: 23%;
  z-index: -1;
  fill: var(--gold);
  opacity: .85;
}
p {
  color: var(--vp-c-text-2);
  max-width: 26em;
  font-size: clamp(13px, 1.5vw, 15px);
  line-height: 1.85;
}
.feature-links {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  margin-top: 19px;
  font-size: 14px;
  font-weight: 600;
}
.read {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
  border-radius: 8px;
  padding: 10px 17px;
  font-size: 13px;
  line-height: 20px;
}
.read:hover { color: #1f2438; background: var(--gold); }
.cover {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  aspect-ratio: 1.49;
  border-radius: 18px;
  background: radial-gradient(ellipse at 84% 90%, #f4acc8, transparent 60%), linear-gradient(130deg, #e4dcff, #e9dbff 49%, #f5c1d9);
}
.dark .cover {
  background: radial-gradient(ellipse at 84% 90%, #784b78, transparent 60%), linear-gradient(130deg, #50436b, #4d385d 49%, #974e6c);
}
.cover::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(#37224726 .75px, transparent .9px) 0 0 / 9px 9px;
  mask-image: linear-gradient(-45deg, transparent 50%, black);
}
.disc {
  position: absolute;
  width: 57%;
  aspect-ratio: 1;
  right: -7%;
  top: 9%;
  border-radius: 50%;
  background: repeating-radial-gradient(transparent 0 2.5px, #ffffff17 3.2px, #18172460 4px),
    conic-gradient(from 40deg, #171421, #504a5f, #181622 22%, #17141e 45%, #514962 52%, #121220 66%, #161421);
  box-shadow: 1px 5px 11px #251d3933;
}
.disc::after {
  content: '';
  position: absolute;
  inset: 31%;
  border-radius: 50%;
  background: radial-gradient(circle, #f7bed7 5%, #141124 6% 10%, #d765a1 11% 55%, #e07db9 56%);
}
.cover img {
  position: absolute;
  width: 78.5%;
  left: 6.5%;
  top: 16%;
  transform: rotate(-5deg);
  border-radius: 3% / 5%;
  box-shadow: 0 12px 24px -6px #150e3875, 0 1px 3px #241a4654;
  transition: transform .27s ease;
}
.cover:hover img { transform: rotate(-2deg) scale(1.02); }
.spark, .wave { position: absolute; }
.spark { top: 6.5%; right: 8%; width: 13.5%; transform: rotate(12deg); }
.wave { left: 4%; bottom: 7%; width: 23%; transform: rotate(9deg); }
@media (max-width: 640px) {
  .feature { display: flex; flex-direction: column; gap: 20px; align-items: stretch; }
  .cover { order: -1; aspect-ratio: 1.94; }
  .cover img { width: 64%; left: 12%; top: 11%; }
  .disc { width: 45%; right: 4%; top: 6%; }
  .spark { width: 11%; right: 9%; top: 5%; }
  .wave { width: 19%; }
  p { max-width: none; font-size: 14px; }
  h1, h2 { margin: 8px 0 9px; font-size: clamp(26px, 5.8vw, 30px); }
  .feature-links { margin-top: 14px; }
}
</style>
