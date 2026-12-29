<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import BlogIcon from './BlogIcon.vue'
import { data as posts } from './posts.data.mjs'

const props = defineProps({ picks: Boolean })
const topics = ['全部', ...new Set(posts.map(post => post.category))]
const selected = ref('全部')
const rows = computed(() => posts.filter(post => props.picks
  ? post.pick
  : selected.value === '全部' || post.category === selected.value))

const icons = {
  Tauri: 'music',
  'Vue 3': 'calendar',
  'Element Plus': 'grid',
  'Three.js': 'cube',
  Docker: 'server',
  'Node.js': 'code',
  飞书: 'pen',
}
</script>

<template>
  <section :class="{ archive: !picks }">
    <div class="page-heading" v-if="picks">
      <h2>往期文章</h2>
      <a :href="withBase('/archives.html')">全部文章 <BlogIcon name="arrow" :size="16" /></a>
    </div>
    <template v-else>
      <div class="page-heading">
        <h1>全部文章</h1>
        <span aria-live="polite">{{ rows.length }} 篇</span>
      </div>
      <div class="topics" role="group" aria-label="文章分类">
        <button v-for="topic in topics" :key="topic" type="button" :aria-pressed="selected === topic"
          @click="selected = topic">{{ topic }}</button>
      </div>
    </template>

    <ul>
      <li v-for="post in rows" :key="post.url">
        <a class="post" :href="withBase(post.url)">
          <span class="emblem" :class="icons[post.tag]">
            <BlogIcon :name="icons[post.tag] || 'pen'" :size="20" />
          </span>
          <strong>{{ post.title }}</strong>
          <small>{{ post.tag }}</small>
          <time :datetime="post.date">{{ post.date.replaceAll('-', '.') }}</time>
          <BlogIcon class="go" name="arrow" :size="16" />
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.topics {
  display: flex;
  gap: clamp(16px, 3vw, 32px);
  margin: 12px 0 20px;
  flex-wrap: wrap;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.topics button { min-height: 40px; }
.topics button:hover { color: var(--vp-c-brand-1); }
.topics button[aria-pressed=true] {
  color: var(--vp-c-text-1);
  font-weight: 650;
  text-decoration: underline 3px var(--gold);
  text-underline-offset: 7px;
}
.post {
  display: grid;
  grid-template-columns: 34px 1fr 6em auto 16px;
  gap: clamp(10px, 1.65vw, 20px);
  align-items: center;
  min-height: 63px;
  border-top: 1px solid var(--vp-c-divider);
  padding: 9px 0;
}
.post strong { font-size: clamp(14px, 1.7vw, 16px); line-height: 1.55; }
.post small { font-size: 12px; color: var(--vp-c-text-2); }
.go { opacity: .55; }
.emblem {
  --tone: #8060cd;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  color: var(--tone);
  background: color-mix(in srgb, var(--tone) 11%, var(--vp-c-bg));
}
.calendar, .code { --tone: #298669; }
.server, .grid { --tone: #247bb2; }
.music { --tone: #b74a7d; }
.pen { --tone: #ac7322; }
.dark .emblem { color: color-mix(in srgb, var(--tone) 55%, white); }
@media (max-width: 760px) {
  .post { grid-template-columns: 34px 1fr auto 16px; }
  .post small { display: none; }
}
@media (max-width: 600px) {
  .post { grid-template-columns: 34px 1fr auto; gap: 10px; }
  .go { display: none; }
}
@media (max-width: 450px) {
  .post { grid-template-columns: 34px 1fr; }
  .post time { display: none; }
  .archive .post { row-gap: 1px; }
  .archive .emblem { grid-row: span 2; }
  .archive time { display: block; }
}
</style>
