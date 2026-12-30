<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as posts } from './posts.data.mjs'
import BlogIcon from './BlogIcon.vue'

const { page, theme, site, isDark } = useData()
const path = computed(() => '/' + page.value.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '.html'))
const index = computed(() => posts.findIndex(post => post.url === path.value))
const article = computed(() => posts[index.value])
const current = computed(() => {
  if (path.value.startsWith('/projects/')) return '/projects.html'
  return index.value < 0 ? path.value : '/archives.html'
})
</script>

<template>
  <div class="blog">
    <a class="skip" href="#VPContent">跳到正文</a>
    <header class="masthead">
      <a class="brand" :href="withBase('/')">
        <img :src="withBase('/logo.svg')" width="34" height="34" alt="">
        {{ site.title }}
      </a>
      <nav aria-label="主导航">
        <a v-for="item in theme.nav" :key="item.link" :href="withBase(item.link)"
          :aria-current="current === item.link ? 'page' : undefined">{{ item.text }}</a>
      </nav>
      <button type="button" class="theme-toggle" aria-label="切换深浅色模式" :aria-pressed="isDark" @click="isDark = !isDark">
        <BlogIcon name="moon" :size="20" />
        <BlogIcon name="sun" :size="20" />
      </button>
    </header>

    <main id="VPContent">
      <section v-if="page.isNotFound" class="about-me">
        <h1>没有找到这篇文章</h1>
        <a :href="withBase('/archives.html')">浏览全部文章 →</a>
      </section>
      <article v-else-if="article" class="reading">
        <div class="article-meta">
          <a :href="withBase('/archives.html')"><BlogIcon name="arrow" :size="16" />全部文章</a>
          <span class="byline">{{ article.tag }}
            <time v-if="article.date" :datetime="article.date">{{ article.date.replaceAll('-', '.') }}</time>
          </span>
        </div>
        <details v-if="page.headers.length > 2" :key="path" class="toc">
          <summary>本篇目录</summary>
          <a v-for="heading in page.headers" :key="heading.link" :href="heading.link">{{ heading.title }}</a>
        </details>
        <Content class="vp-doc" />
        <nav class="post-neighbors" aria-label="前后文章">
          <a v-if="posts[index + 1]" :href="withBase(posts[index + 1].url)">
            <span>上一篇</span>{{ posts[index + 1].title }}
          </a>
          <a v-if="posts[index - 1]" :href="withBase(posts[index - 1].url)" class="newer">
            <span>下一篇</span>{{ posts[index - 1].title }}
          </a>
        </nav>
      </article>
      <Content v-else />
    </main>

    <footer class="blog-footer">
      <span>© {{ site.title }} · roy2651</span>
      <nav aria-label="站外链接">
        <a v-for="item in theme.links" :key="item.link" :href="item.link" target="_blank" rel="noopener noreferrer">{{ item.text }} ↗</a>
      </nav>
    </footer>
  </div>
</template>
