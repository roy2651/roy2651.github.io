module.exports = {
  lang: 'zh-CN',
  title: '十块钱',
  description: '十块钱的个人博客，记录前端开发、桌面应用和项目实践。',
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48 64x64' }],
    ['link', { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml', sizes: 'any' }],
    ['link', { rel: 'apple-touch-icon', href: '/logo.png' }],
  ],
  markdown: { headers: { level: [2] } },
  // Avoid downloading the Three.js demo just because its link is visible.
  router: { prefetchLinks: false },
  // Let Vite process the CSS imports from Element Plus during static rendering.
  vite: { ssr: { noExternal: ['element-plus'] } },
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '文章', link: '/archives.html' },
      { text: '项目', link: '/projects.html' },
      { text: '关于', link: '/about.html' },
    ],
    links: [
      { text: 'GitHub', link: 'https://github.com/roy2651' },
      { text: 'Gitee', link: 'https://gitee.com/roy2651' },
      { text: 'Twitter', link: 'https://twitter.com/roy2651' },
      { text: '梯子推荐', link: 'https://w1.soxo.top/auth/register?code=hn3F' },
    ],
  },
}
